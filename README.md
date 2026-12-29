# Exvorn — site do AetherCore

Repositório do site público do AetherCore, publicado em
[exvorn.tech](https://exvorn.tech). É um app React (Create React App
via Craco) em `frontend/`, servido pelo GitHub Pages.

> Vai editar com um agente de IA (ChatGPT, Muse etc.)? Peça para ele
> ler o [`AGENTS.md`](AGENTS.md) antes: lá estão o mapa do repositório,
> a paleta, o padrão do blog e o que não fazer.

## Como rodar localmente

Pré-requisitos: Node 20 e Yarn.

```bash
cd frontend
yarn install --frozen-lockfile
yarn start        # http://localhost:3000
```

Testes e build:

```bash
CI=true yarn test --watchAll=false   # suíte Jest completa
yarn build                           # build de produção
```

O `yarn build` roda também o `postbuild`
(`frontend/scripts/sync-build.js`), que copia o resultado para `docs/`
na raiz e gera as entradas por rota, o sitemap e o `llms-full.txt`.

## Estrutura

```
frontend/
  src/
    pages/        uma página por arquivo (Home, Produto, Blog, …)
    components/   layout, seções e UI reutilizável
    data/         textos PT/EN (content.js), posts do blog, metadados
    context/      idioma PT/EN
    *.css         temas — reference-theme.css é a fonte da paleta
  public/         imagens e arquivos servidos como estão
  scripts/        sync-build.js (postbuild)
docs/             saída gerada do build, servida pelo GitHub Pages
.github/workflows/deploy.yml   deploy automático
```

A paleta do site é espelho da do aplicativo AetherCore (paper, ink,
azul elétrico e lime), com contraste WCAG AA e respeito a
`prefers-reduced-motion`. Os tokens vivem em
`frontend/src/reference-theme.css`.

## Deploy

Push ou merge na branch `main` dispara o workflow
`.github/workflows/deploy.yml`: ele instala as dependências com Yarn,
roda o build e publica a pasta `docs/` no GitHub Pages, no domínio
`exvorn.tech` (arquivo `CNAME`). Ou seja: **mesclar na `main` publica
o site**. Trabalhe em branch e abra PR.

Não edite `docs/` à mão — é gerado pelo build e sobrescrito a cada
publicação.
