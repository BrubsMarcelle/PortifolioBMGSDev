"""API do assistente do portfólio (POST /api/chat).

Rodar localmente, a partir da raiz do repositório:
    uvicorn api.main:app --reload --port 8000

Em produção (Dockerfile), a mesma aplicação também serve o build do Angular:
defina STATIC_DIR com a pasta do build e tudo fora de /api vira o site.
"""

import logging
import os
import time
from collections import defaultdict, deque
from pathlib import Path
from typing import Literal

from anthropic import APIConnectionError, APIStatusError, AsyncAnthropic
from fastapi import Depends, FastAPI, HTTPException, Request
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field, field_validator

try:
    from .prompt import montar_system_prompt
except ImportError:  # executado como módulo solto (ex.: alguns runtimes serverless)
    from prompt import montar_system_prompt

logger = logging.getLogger("portfolio-chat")

MODELO = os.getenv("ANTHROPIC_MODEL", "claude-haiku-5-5")
MAX_TOKENS_RESPOSTA = 600
MAX_MENSAGENS = 12  # histórico enviado ao modelo
MAX_CARACTERES = 4000  # cabe a descrição de uma vaga colada
LIMITE_REQUISICOES = int(os.getenv("CHAT_RATE_LIMIT", "15"))
JANELA_SEGUNDOS = int(os.getenv("CHAT_RATE_WINDOW", "600"))

SYSTEM_PROMPT = montar_system_prompt()

app = FastAPI(title="Portfólio BMGS.dev — assistente", docs_url=None, redoc_url=None)


class Mensagem(BaseModel):
    role: Literal["user", "assistant"]
    content: str = Field(min_length=1, max_length=MAX_CARACTERES)

    @field_validator("content")
    @classmethod
    def sem_espacos_vazios(cls, valor: str) -> str:
        valor = valor.strip()
        if not valor:
            raise ValueError("mensagem vazia")
        return valor


class ChatRequest(BaseModel):
    messages: list[Mensagem] = Field(min_length=1, max_length=40)

    @field_validator("messages")
    @classmethod
    def termina_com_usuario(cls, mensagens: list[Mensagem]) -> list[Mensagem]:
        if mensagens[-1].role != "user":
            raise ValueError("a última mensagem precisa ser do usuário")
        return mensagens


class ChatResponse(BaseModel):
    reply: str


class LimitadorPorIp:
    """Limite simples em memória. Numa função serverless cada instância tem o seu,
    então isto segura abuso casual; o teto de gasto fica no painel da Anthropic."""

    def __init__(self, limite: int, janela: int) -> None:
        self.limite = limite
        self.janela = janela
        self._acessos: dict[str, deque[float]] = defaultdict(deque)

    def permitir(self, chave: str) -> bool:
        agora = time.monotonic()
        acessos = self._acessos[chave]
        while acessos and agora - acessos[0] > self.janela:
            acessos.popleft()
        if len(acessos) >= self.limite:
            return False
        acessos.append(agora)
        return True


limitador = LimitadorPorIp(LIMITE_REQUISICOES, JANELA_SEGUNDOS)
_cliente: AsyncAnthropic | None = None


def obter_cliente() -> AsyncAnthropic:
    global _cliente
    if _cliente is None:
        if not os.getenv("ANTHROPIC_API_KEY"):
            raise HTTPException(503, "O assistente ainda não foi configurado.")
        _cliente = AsyncAnthropic(timeout=30, max_retries=1)
    return _cliente


def ip_do_cliente(request: Request) -> str:
    """IP de quem fez a pergunta, para o limite de requisições.

    Atrás de um proxy (Traefik no Coolify, Vercel), o IP real vem no
    X-Forwarded-For. Usamos o ÚLTIMO valor da lista, que é o que o nosso proxy
    acrescentou: os primeiros podem ter sido escritos pelo próprio visitante
    para fugir do limite.
    """
    encaminhado = request.headers.get("x-forwarded-for")
    if encaminhado:
        ultimo = encaminhado.split(",")[-1].strip()
        if ultimo:
            return ultimo
    return request.client.host if request.client else "desconhecido"


def preparar_historico(mensagens: list[Mensagem]) -> list[dict[str, str]]:
    recentes = mensagens[-MAX_MENSAGENS:]
    # a API exige que a conversa comece pelo usuário
    while recentes and recentes[0].role != "user":
        recentes = recentes[1:]
    return [{"role": m.role, "content": m.content} for m in recentes]


@app.post("/api/chat", response_model=ChatResponse)
async def chat(
    corpo: ChatRequest,
    request: Request,
    cliente: AsyncAnthropic = Depends(obter_cliente),
) -> ChatResponse:
    if not limitador.permitir(ip_do_cliente(request)):
        raise HTTPException(429, "Muitas perguntas seguidas. Tente de novo em alguns minutos.")

    try:
        resposta = await cliente.messages.create(
            model=MODELO,
            max_tokens=MAX_TOKENS_RESPOSTA,
            system=SYSTEM_PROMPT,
            messages=preparar_historico(corpo.messages),
        )
    except (APIStatusError, APIConnectionError):
        logger.exception("Falha ao chamar a API do modelo")
        raise HTTPException(502, "O assistente está indisponível agora. Tente mais tarde.")

    texto = "".join(bloco.text for bloco in resposta.content if bloco.type == "text").strip()
    if not texto:
        raise HTTPException(502, "O assistente não conseguiu responder. Tente reformular.")
    return ChatResponse(reply=texto)


@app.get("/api/health")
async def health() -> dict[str, str]:
    return {"status": "ok"}


# Site estático (build do Angular), montado por último para não cobrir /api.
_static_dir = os.getenv("STATIC_DIR")
if _static_dir and Path(_static_dir).is_dir():
    app.mount("/", StaticFiles(directory=_static_dir, html=True), name="site")
