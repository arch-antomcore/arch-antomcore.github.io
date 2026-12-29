# Frontend do site Exvorn

Aplicação React (Craco) do site https://exvorn.tech/.

Antes de editar, leia o guia completo na raiz do repositório:
[`../AGENTS.md`](../AGENTS.md) — mapa do repo, paleta espelho do
AetherCore, padrão do blog, claims proibidos e checklist pré-merge.

Comandos (Node 20 no CI, Yarn 1):

```bash
yarn install --frozen-lockfile
yarn start   # desenvolvimento em http://localhost:3000
CI=true yarn test --watchAll=false
yarn build   # postbuild gera ../docs (artefato, não editar à mão)
```

Mesclar na `main` publica o site (GitHub Actions → GitHub Pages).
