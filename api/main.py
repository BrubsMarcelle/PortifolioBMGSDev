"""Servidor do portfólio em produção (Dockerfile / Coolify).

Serve o build do Angular (pasta em STATIC_DIR) e um /api/health para o
healthcheck. O assistente do site responde no próprio navegador, sem IA e sem
chamar esta API: as respostas ficam em src/app/data/assistant.data.ts.

Rodar localmente, a partir da raiz do repositório, depois de `npm run build`:
    STATIC_DIR=dist/portfolio/browser uvicorn api.main:app --port 8000
"""

import os
from pathlib import Path

from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles

app = FastAPI(title="Portfólio BMGS.dev", docs_url=None, redoc_url=None, openapi_url=None)


@app.get("/api/health")
async def health() -> dict[str, str]:
    return {"status": "ok"}


# Site estático (build do Angular), montado por último para não cobrir /api.
_static_dir = os.getenv("STATIC_DIR")
if _static_dir and Path(_static_dir).is_dir():
    app.mount("/", StaticFiles(directory=_static_dir, html=True), name="site")
