# Prompt — Portfólio Bruna Marcelle (Angular)

---

Você vai recriar o meu portfólio pessoal em **Angular**, de forma **idêntica** ao arquivo `portfolio-referencia.html`, que está na raiz do projeto. Esse arquivo é a **fonte da verdade**: textos, cores, fontes, tamanhos, espaçamentos, SVGs e animações devem sair exatamente iguais. Abra-o no navegador e compare com o resultado ao final de cada etapa.

## Stack e estrutura

- Angular (versão estável mais recente), **standalone components**, sem NgModules.
- Estilos em **SCSS**. Nada de Tailwind, Bootstrap ou biblioteca de UI.
- Página única (one-page) com âncoras; não precisa de rotas além da raiz.
- Crie com: `ng new portfolio --style=scss --routing=false --ssr=false`.
- Use o novo control flow (`@for`, `@if`) e `signal`/constantes tipadas para os dados.

Organize assim:

```
src/
  app/
    data/portfolio.data.ts        // todos os textos e listas (tipados com interfaces)
    components/
      starfield/                  // SVG de estrelas do fundo do topo
      header/
      hero/                       // seção #inicio + ilustração da galáxia
      about/                      // #sobre
      skills/                     // #skills
      timeline/                   // #trajetoria
      projects/                   // #projetos
      offline/                    // seção "05 · Fora do código" (cenário rosa)
      footer/                     // #contato
    app.component.ts / .html / .scss
  styles.scss                     // tokens, reset e classes globais
  index.html                      // fontes do Google
```

## Regras de fidelidade

1. **Copie, não reescreva.** Todo texto deve ser copiado literalmente do arquivo de referência, com acentos, pontuação e o caractere "·".
2. **SVGs**: copie os SVGs (estrelas do fundo, galáxia do hero e cenário da seção 05) exatamente, com os mesmos `viewBox`, caminhos, gradientes, filtros, cores e opacidades. Como o Angular trata SVG inline normalmente, coloque-os direto nos templates dos componentes.
   - Os `id` de gradiente/filtro (`heroNebula`, `heroCore`, `heroBlur`, `fsSky`, `fsGlow`, `fsFloor`) precisam ser únicos na página; mantenha-os.
   - Elementos SVG com animação usam as classes globais `.tw`, `.drift`, `.crackle` e `.spark`. Como o Angular encapsula estilos por componente, defina essas classes e os `@keyframes` em `styles.scss` (globais), não no SCSS do componente.
3. **Estilos inline → SCSS.** A referência usa muitos `style="…"`. Converta cada um para classes no SCSS do componente, mantendo os mesmos valores (px, `clamp`, `line-height`, `gap`, `flex`, `grid`, bordas, raios). Não arredonde nem "melhore" nada.
4. **Cor de destaque**: `#E5A93C` (aparece no ponto do logo, no ponto do nome, nos botões principais e no "?" do contato). Crie uma variável CSS `--accent: #E5A93C`.
5. **Responsividade**: mantenha o mesmo comportamento da referência (flex com `flex-wrap`, `grid` com `auto-fit/minmax`, `clamp` nos títulos). Adicione `<meta name="viewport">`.
6. **Acessibilidade**: mantenha `aria-label`, `aria-hidden`, `role="img"`, `aria-labelledby="fora"` e a ordem dos títulos (h1 → h2 → h3).
7. **Movimento reduzido**: mantenha a regra `@media (prefers-reduced-motion: reduce)` que desliga `.tw`, `.drift`, `.crackle` e `.spark`.
8. Os dois cards de projeto têm um espaço 16:9 para print (“Print do PlannerFinanceiro” e “Print do MockUp Data API”). Deixe como um `div` com o mesmo fundo e texto, preparado para trocar por `<img>` depois (deixe um campo `image?: string` no dado do projeto; se existir, mostre a imagem com `object-fit: cover`).

## Design tokens (`styles.scss`)

```scss
:root {
  --bg: #141824;          // fundo da página
  --surface: #1B2A4A;     // cards e chips
  --border: #2B3566;      // borda dos cards / linha do rodapé
  --line: #3A3F7A;        // borda dos chips, órbitas, linha da timeline
  --text: #DDD8CE;        // texto principal
  --muted: #A9A49A;       // texto do rodapé
  --accent: #E5A93C;      // dourado
  --accent-hover: #F3C56A;
  --coral: #D96B6B;
  --teal: #38B2AC;
  --rose: #C48B9F;
  --violet: #7E6BA6;
  --lavender: #B3A4D6;
  --rust: #C55A4A;
}
```

Fontes (Google Fonts, no `index.html`): **Unbounded** 500/700/800 (títulos), **Inter** 400/500/600 (texto), **JetBrains Mono** 400/500 (eyebrows e rodapé).

Classes globais (copie da referência): `body`, `a` / `a:hover`, `.chip`, `.card`, `.btn`, `.eyebrow`, os `@keyframes` `twinkle`, `drift`, `crackle`, `rise` e a regra de movimento reduzido.

## Conteúdo por seção (confira tudo contra a referência)

- **Header**: logo `BMGS.dev` (ponto em dourado) + nav: Sobre, Skills, Trajetória, Projetos, Contato.
- **Hero (#inicio)**: eyebrow `// transmissão recebida de São José dos Campos`, título "Bruna / Marcelle." (quebra de linha, ponto dourado), parágrafo de apresentação com "front-end" em destaque, botões "Ver projetos" e "Vamos conversar", chips Angular, React, TypeScript, C# / .NET, Python e, à direita, a ilustração SVG da galáxia espiral com o sol `</>` ao centro.
- **01 · Sobre (#sobre)**: card com texto à esquerda e grade de números à direita: 4+, 7, 2, Pós (2026–2027) e o card largo "Graduação em Ciência da Computação (out/2021 – nov/2025)".
- **02 · Constelação de skills (#skills)**: 5 cards (Front-end, Back-end e integrações, Dados e cloud, Qualidade e times, IA e automação), cada um com sua cor na borda superior e no título, e seus chips.
- **03 · Trajetória (#trajetoria)**: timeline vertical com 3 cargos na DM (datas, títulos e descrições exatamente como na referência).
- **04 · Projetos (#projetos)**: PlannerFinanceiro e MockUp Data API, com chips e link "Código no GitHub →".
- **05 · Fora do código**: card com o cenário SVG rosa/carmesim (céu, clarão, raios, fragmentos flutuando, chão espelhado) e o painel escuro com o título "MODO FIRESTARTER: LIGADO." ("fire" em coral, "starter" em dourado) e o texto sobre K/DA, ARAM, ARAM Desordem e TFT.
- **06 · Contato (#contato)**: título "Bora construir algo que brilhe?", botões de e-mail, WhatsApp, LinkedIn e GitHub (mesmos links da referência) e o rodapé "Feito com Angular, café e poeira de estrelas · São José dos Campos, SP".

## Extras

- `scroll-behavior: smooth` no `html` para as âncoras do menu.
- Links externos (LinkedIn, GitHub, WhatsApp) com `target="_blank" rel="noopener noreferrer"`.
- Não adicione seções, textos, ícones, emojis ou animações que não estão na referência.

## Como entregar

Trabalhe em etapas e me mostre o resultado de cada uma:
1. Criar o projeto, tokens, fontes e classes globais.
2. Criar `portfolio.data.ts` com todos os textos.
3. Criar os componentes na ordem da página.
4. Rodar `ng serve`, abrir lado a lado com `portfolio-referencia.html` em 1440 px e em 390 px de largura, e corrigir qualquer diferença.
5. Rodar `ng build` sem erros nem warnings.
