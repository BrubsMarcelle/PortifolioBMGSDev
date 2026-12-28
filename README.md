# Portfolio

## Assistente do portfólio (chatbot)

O botão "Pergunte sobre mim" abre um chat que responde perguntas sobre a carreira, as skills e os projetos da Bruna, inclusive se ela combina com uma vaga.

Como funciona:

- **Front (Angular):** `src/app/components/chat` e `src/app/services/chat.service.ts` mandam a conversa para `POST /api/chat`.
- **Back (Python/FastAPI):** `api/main.py` valida a mensagem, aplica um limite por IP e chama a API da Anthropic. A chave fica só no servidor, nunca no navegador.
- **Conhecimento:** `api/curriculo.md` é tudo o que o assistente sabe. Ao mudar algo no site (`portfolio.data.ts`), atualize esse arquivo também.
- **Comportamento:** as regras (não inventar, ser sincero sobre encaixe em vagas, só falar da Bruna) ficam em `api/prompt.py`.

### Rodar localmente

```bash
# 1. Back-end (na raiz do projeto)
python -m venv .venv
source .venv/bin/activate          # Windows: .venv\Scripts\activate
pip install -r api/requirements.txt -r requirements-dev.txt
cp .env.example .env               # preencha ANTHROPIC_API_KEY
uvicorn api.main:app --reload --port 8000 --env-file .env

# 2. Front-end (outro terminal)
npm start
```

O `ng serve` repassa as chamadas de `/api` para `localhost:8000` (veja `proxy.conf.json`).
Sem a chave configurada, o chat abre normalmente e mostra "O assistente ainda não foi configurado".

### Testes

```bash
pytest api          # back-end
npm test            # front-end
```

### Publicação na VPS com Coolify (bmgs.dev)

O `Dockerfile` monta tudo num container só: primeiro faz o build do Angular, depois sobe a API em FastAPI, que também serve o site. `bmgs.dev` abre o portfólio e `bmgs.dev/api/...` responde o assistente.

1. Acesse o painel do Coolify (no template da Hostinger: `http://IP-DA-VPS:3000`). Use uma senha forte.
2. **Projects › Add New Project › Add New Resource › Public Repository** (ou GitHub App, se o repositório ficar privado) com `https://github.com/BrubsMarcelle/PortifolioBMGSDev`, branch `main`.
3. **Build Pack:** `Dockerfile`. **Porta:** `8000`.
4. **Environment Variables:** `ANTHROPIC_API_KEY` (opcionais: `ANTHROPIC_MODEL`, `CHAT_RATE_LIMIT`, `CHAT_RATE_WINDOW`).
5. **Deploy** e teste pelo endereço `*.sslip.io` que o Coolify gerar: a página, o download do currículo e o chat.
6. **Domínios:** em Domains, coloque `https://bmgs.dev,https://www.bmgs.dev`.
7. **DNS na Hostinger:** registros **A** de `@` e de `www` apontando para o IP da VPS. Apague os A/AAAA antigos do `@`.
8. Quando o DNS propagar, o Coolify (Traefik) emite o certificado HTTPS sozinho. Domínios `.dev` só abrem com HTTPS, então o site pode dar erro até lá.
9. Para deploy automático a cada push na `main`, ative em **Webhooks / Auto Deploy** (com o GitHub App é automático).

O `vercel.json` continua no repositório como alternativa de hospedagem na Vercel.

### Alternativa: Vercel

O `vercel.json` usa Vercel Services: o Angular (`site`) e a API em Python (`assistente`, pasta `api/`) saem no mesmo deploy e no mesmo domínio. Tudo em `/api/...` vai para a API; o resto vai para o site.

1. Em vercel.com, importe este repositório (Add New › Project). A Vercel lê o `vercel.json` sozinha.
2. Em Settings › Environment Variables, crie `ANTHROPIC_API_KEY`.
3. Teste no endereço `*.vercel.app` que a Vercel gerar: a página, o download do currículo e o chat.
4. Em Settings › Domains, adicione `bmgs.dev` (e aceite o `www.bmgs.dev` que ela sugere).
5. Na Hostinger (DNS do domínio), crie os registros que a Vercel mostrar: um **A** em `@` e um **CNAME** em `www`. Apague os registros A/AAAA antigos do `@`.
6. Espere a propagação; o HTTPS é ativado automaticamente.

### Antes de publicar

- Crie a chave em https://console.anthropic.com e defina um **limite de gasto mensal** lá.
- Configure `ANTHROPIC_API_KEY` como variável de ambiente na hospedagem (nunca no código).
- O limite por IP é em memória: segura abuso casual, mas o teto real de custo é o limite de gasto da conta.


This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 22.3.0.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
