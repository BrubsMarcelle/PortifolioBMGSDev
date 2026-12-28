# Portfólio BMGS.dev

Portfólio da Bruna Marcelle em Angular, publicado em https://bmgs.dev.

## Assistente do portfólio (sem IA)

O botão "Pergunte sobre mim" abre um chat que responde perguntas sobre a carreira, as skills e os projetos, **sem IA e sem custo**: tudo roda no navegador.

- **Respostas prontas:** `src/app/data/assistant.data.ts`, em `ASSISTANT_TOPICS`. Cada tema tem palavras-chave (sem acento, em minúsculas) e a resposta. Para mudar um texto ou ensinar uma pergunta nova, edite esse arquivo.
- **Tecnologias:** `TECH_SKILLS` lista o que ela tem (`has: true`) e o que não aparece no currículo (`has: false`, com a experiência mais próxima em `similar`).
- **Comparação de vagas:** quando a pessoa cola a descrição de uma vaga, `src/app/services/assistant.service.ts` procura as tecnologias citadas e avisa sobre senioridade, inglês, modalidade e PCD.
- Quando não reconhece a pergunta, responde que não sabe e mostra os contatos.

Ao mudar algo na página (`src/app/data/portfolio.data.ts`), confira se o `assistant.data.ts` continua dizendo o mesmo.

## Rodar localmente

```bash
npm install
npm start          # http://localhost:4200
```

## Testes

```bash
npm test           # front-end (inclui o assistente)
pytest api         # servidor de produção
```

## Publicação na VPS com Coolify (bmgs.dev)

O `Dockerfile` faz o build do Angular e sobe um servidor FastAPI pequeno que entrega o site (e `/api/health` para o healthcheck do Coolify).

1. Painel do Coolify: crie o recurso a partir de `https://github.com/BrubsMarcelle/PortifolioBMGSDev`, branch `main`.
2. **Build Pack:** `Dockerfile`. **Porta:** `8000`. Não precisa de variáveis de ambiente.
3. **Domains:** `https://bmgs.dev,https://www.bmgs.dev`.
4. **DNS na Hostinger:** registro **A** de `@` para o IP da VPS e **CNAME** `www` para `bmgs.dev`. Sem registros AAAA nem redirecionamento de domínio.
5. O Coolify (Traefik) emite o HTTPS sozinho. Domínios `.dev` só abrem com HTTPS.
6. Com **Auto Deploy** ligado, cada merge na `main` atualiza o site.

### Alternativa: Vercel

O `vercel.json` sobe o site (`site`) e o servidor de `api/` (`assistente`) no mesmo deploy. Importe o repositório na Vercel e adicione o domínio em Settings › Domains.

## Angular CLI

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
