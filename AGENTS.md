# AGENTS.md — site Exvorn (exvorn.tech)

Guia para qualquer agente (ChatGPT, Muse ou outro) que for editar este
repositório. Leia antes de mexer. O dono é o Matheus; publicação só com
ordem dele.

## O que é

Site público do AetherCore, em https://exvorn.tech. É um app React
(Create React App via Craco) em `frontend/`, publicado no GitHub Pages.
Não é o aplicativo AetherCore — é só o site dele. Claims sobre o produto
seguem a regra da seção "Conteúdo e claims" abaixo.

## Mapa do repositório

| Caminho | O que é | Editar? |
|---|---|---|
| `frontend/` | O site em si (React + Craco + Tailwind) | Sim, é a fonte |
| `frontend/src/pages/` | Uma página por arquivo (`Home.jsx`, `Produto.jsx`, `Blog.jsx`, `Precos.jsx`, …); rotas declaradas em `frontend/src/App.js` | Sim |
| `frontend/src/components/site/` | Layout, Nav, Footer, hero, seções compartilhadas | Sim |
| `frontend/src/components/aether/` | Seções editoriais do AetherCore (hero, capítulos, preços) | Sim |
| `frontend/src/components/ui/` | Componentes de UI reutilizáveis | Sim, com cuidado (usados em várias páginas) |
| `frontend/src/data/content.js` | Textos públicos bilíngues (`CONTENT_PT` e `CONTENT_EN`) e a lista `STACK` | Sim — é onde mora a maior parte da copy |
| `frontend/src/data/blogPosts.js` | Posts atuais do blog + junção com o arquivo histórico | Sim |
| `frontend/src/data/blogPostsCurated.js` | Arquivo de engenharia curado: 17 posts históricos republicáveis (`historical: true`) | Só com o padrão de blog abaixo |
| `frontend/src/data/routeMeta.json` | Título/descrição/canonical por rota, usados no build para SEO | Sim; nunca trocar o domínio canônico (ver abaixo) |
| `frontend/src/context/LanguageContext.jsx` | Idioma PT/EN (padrão `pt`, salvo em `localStorage` na chave `aether-lang`) | Raramente |
| `frontend/public/` | Assets servidos como estão: imagens, `CNAME`, `llms.txt`, `aether-updates-ai.md`, `robots.txt`, `sitemap.xml` (o sitemap é regenerado no build) | Sim |
| `frontend/scripts/sync-build.js` | Script de `postbuild`: copia o build para `build/` e `docs/`, gera entrada HTML por rota com metadados, `404.html`, sitemap e `llms-full.txt` | Só sabendo o que faz |
| `.github/workflows/deploy.yml` | Deploy: push na `main` → build → GitHub Pages | Raramente |
| `.github/workflows/update-leak-stats.yml` | Atualização automática de estatísticas (commits do bot na `main`) | Não |
| `docs/` | **Saída gerada do build**, servida pelo Pages | **Nunca editar à mão** |
| `build/` (raiz e `frontend/build/`) | Saída gerada do build | Nunca editar à mão |
| `backend/`, `tests/`, `templates/`, `memory/` | Material auxiliar/legado; não fazem parte do deploy do site | Não sem ordem do Matheus |

Imports usam o alias `@/` para `frontend/src/` (configurado em
`frontend/craco.config.js` e `frontend/jsconfig.json`).

## Como rodar, testar e buildar

Pré-requisito: Node 20 (é a versão do CI de deploy) e Yarn. Tudo dentro
de `frontend/`:

```bash
cd frontend
yarn install --frozen-lockfile   # instala exatamente o yarn.lock
yarn start                       # dev server em http://localhost:3000
yarn test                        # Jest via Craco (modo watch)
CI=true yarn test --watchAll=false   # suíte completa, sem watch
yarn build                       # build de produção + postbuild (sync-build.js)
```

Notas:

- Os scripts reais são os do `frontend/package.json`: `start`, `build`,
  `postbuild` e `test`, todos via Craco. Não há script de lint separado.
- `yarn build` dispara o `postbuild`, que **apaga e recria** `build/` e
  `docs/` na raiz a partir de `frontend/build/`. Rodar build local
  portanto mexe em `docs/` — não commite `docs/` gerado localmente sem
  necessidade; o deploy regenera tudo no CI.
- Existe `package-lock.json` e `yarn.lock` em `frontend/`. O CI usa
  Yarn com `--frozen-lockfile`; use Yarn e não atualize dependência sem
  necessidade. Se mexer em dependência, o `yarn.lock` precisa ir junto.

## Como o deploy funciona

1. Push (ou merge) na branch `main` dispara
   `.github/workflows/deploy.yml` (também dá para disparar manualmente
   via `workflow_dispatch`).
2. O workflow usa Node 20, roda `yarn install --frozen-lockfile` e
   `yarn build` em `frontend/` (com `CI: false`).
3. O `postbuild` (`frontend/scripts/sync-build.js`) copia o resultado
   para `docs/`, gera uma entrada `index.html` por rota listada em
   `frontend/src/data/routeMeta.json` (título, descrição, canonical e
   Open Graph por rota), o `404.html`, o `sitemap.xml` e o
   `llms-full.txt`.
4. O GitHub Pages publica a pasta `docs/` no domínio do `CNAME`:
   **exvorn.tech**.

Consequência prática: **mesclar na `main` é publicar**. Não existe etapa
de aprovação depois do merge. Trabalhe em branch, abra PR e só mescle
com ordem do Matheus e o checklist do fim deste guia cumprido.

O domínio oficial é `exvorn.tech`. Nunca troque canonical, sitemap ou
metadados para `github.io` (o `routeMeta.json` traz esse aviso).

## Design: paleta espelho e onde editar

O site é espelho visual do aplicativo AetherCore: mesmas cores. A fonte
dos tokens é `frontend/src/reference-theme.css`. Os valores vigentes:

| Token | Valor | Papel |
|---|---|---|
| `--paper` | `#f4f1e8` | Fundo principal |
| `--paper-deep` | `#eae6db` | Fundo secundário |
| `--card` | `#f7f4ec` | Cartões/superfícies |
| `--ink` | `#211d18` | Texto principal |
| `--ink-soft` | `#2c291e` | Texto secundário |
| `--ink-muted` | `#575346` | Texto atenuado |
| `--ink-faint` | `#5d584b` | Texto fraco |
| `--ink-ghost` | `#605b4e` | Texto mais fraco (ainda AA) |
| `--aether-blue` | `#0038ff` | Azul elétrico da marca |
| `--aether-blue-deep` | `#08258f` | Azul profundo |
| `--aether-lime` | `#ccff00` | Lime da marca |

Regras:

- **Contraste WCAG AA no mínimo** para texto (4,5:1 em texto normal).
  A escala de tinta acima passa AA sobre `paper`, `card` e
  `paper-deep`; não clareie nenhum nível sem recalcular.
- Combinações proibidas como texto pequeno: lime sobre paper e azul
  sobre ink (contraste insuficiente). Lime e azul são acentos/fundos,
  com texto ink, card ou azul profundo por cima.
- Tokens de cor vivem uma única vez, no `reference-theme.css`. O
  `index.css` não redefine a paleta (os antigos `--aether-arc` e
  `--aether-gold`, sem par no app, foram removidos no fechamento de
  2026-12-28). Não recrie definição duplicada nem token fora do espelho
  sem recalcular contraste.
- **Animações sempre ligadas** (decisão do Matheus, 2026-12-28, ao
  ver o site sem elas): a composição do site é animada por desenho —
  `frontend/src/App.js` usa `<MotionConfig reducedMotion="never">` e
  `frontend/src/lib/motionPreference.js` responde sempre "animated",
  sem consultar o `prefers-reduced-motion` do sistema. Não reintroduza
  trava de movimento reduzido sem ordem expressa dele. Efeitos ainda
  pausam fora da tela.
- Tipografia do site (sistema/Arial Black/Azeret Mono nos tokens de
  fonte do `reference-theme.css`) diverge da do app por desenho — é o
  tratamento de marketing. Mudar fonte é decisão de design do Matheus,
  não correção.

Ordem de import dos temas, em `frontend/src/index.js` (a última folha
vence onde houver conflito):

1. `frontend/src/index.css` — base legada + utilitários; os tokens dela
   estão alinhados aos do reference, mantenha assim.
2. `frontend/src/reference-theme.css` — **fonte dos tokens da paleta**.
3. `frontend/src/cinematic-theme.css`
4. `frontend/src/design-refinements.css`

Para editar design: mude tokens no `reference-theme.css` (e espelhe no
`index.css` se o token existir lá), ajuste `cinematic-theme.css` /
`design-refinements.css` para refinamentos, e os componentes em
`frontend/src/components/` e páginas em `frontend/src/pages/` para
layout. `frontend/src/App.css`, `frontend/src/originkit-section-themes.css`
e CSS junto de componentes (ex.: `components/aether/aether-hero.css`)
também existem — confira se a regra que você procura não está neles
antes de duplicar. Evite cor hardcoded nova em componente; use token.

O teste `frontend/src/visual-contrast.test.js` trava a paleta: ele
confere os tokens do tema, os contrastes AA e o reduced motion. Se ele
falhar depois da sua edição, a edição quebrou o espelho — corrija a
edição, não o teste (salvo decisão de design do Matheus, registrada).

## Textos PT/EN

- A maior parte da copy pública vive em `frontend/src/data/content.js`,
  em `CONTENT_PT` e `CONTENT_EN`, com a mesma estrutura de chaves.
  Editou um texto em PT, edite o correspondente em EN (e vice-versa) —
  os dois idiomas precisam dizer a mesma coisa, inclusive nos limites
  do que é afirmado.
- Parte da copy também está direto nas páginas e componentes
  (`frontend/src/pages/`, `frontend/src/components/`), geralmente
  escolhendo o idioma via `LanguageContext`. Ao corrigir uma afirmação,
  procure o texto nos dois lugares.
- `frontend/public/llms.txt` e `frontend/public/aether-updates-ai.md`
  são textos públicos para agentes de IA; o `llms-full.txt` é gerado no
  build a partir deles. Se a copy mudar de forma relevante, atualize
  esses arquivos também — sem claim novo sem evidência.
- Metadados por rota (título/descrição) ficam em
  `frontend/src/data/routeMeta.json`.

## Blog

Os posts são dados em JavaScript, não arquivos Markdown soltos:

- `frontend/src/data/blogPosts.js` — posts atuais
  (`CURRENT_BLOG_POSTS`) e a exportação `BLOG_POSTS`, que junta atuais
  + arquivados. É o que `frontend/src/pages/Blog.jsx` renderiza.
- `frontend/src/data/blogPostsCurated.js` — arquivo de engenharia
  curado: os 17 posts históricos republicáveis, cada um com
  `historical: true` e a nota de arquivo no texto. Post histórico
  descreve a época dele, não o produto atual. Os demais posts antigos
  (20 arquivados e 7 descartados na curadoria de 2026-12-27/28) não
  estão no site e não voltam sem decisão do Matheus.

Formato de cada entrada (siga o das existentes):

```js
{
  id: "slug-unico-do-post",
  title: "Título em português",
  titleEn: "Title in English",
  excerpt: "Resumo curto em português.",
  excerptEn: "Short summary in English.",
  version: "vX.Y.Z ou rótulo do marco",
  author: { name: "Matheus Peres", avatar: "/founder.jpg" },
  date: "21 de dezembro de 2026",
  dateEn: "December 21, 2026",
  readTime: "4 min read",
  tags: ["Produto", "Rust"],
  content: `Markdown do post em português…`,
  contentEn: `Post markdown in English…`,
}
```

Os campos `*En` são opcionais no código (sem eles, a página mostra o
português), mas o padrão é preencher os dois idiomas.

### Padrão de datas e conteúdo (regra do Matheus)

- O AetherCore foi desenvolvido localmente antes do GitHub. O histórico
  público começa em 2026-08-06 (site) e 2026-09-13 (AetherCore).
- Post com data anterior ao GitHub: a data é assumida como verdadeira
  (trabalho local). Não trate como suspeita nem insinue invenção.
- Post com data dentro do período do GitHub: a data precisa ser
  verificável no repositório; se não bater, corrija para a data real e
  registre a correção.
- Post novo: data real de publicação e assunto verificável no
  repositório naquela data. Nada de retroagir marco.
- Nota de arquivo, quando usada, usa esta redação: "Arquivo do
  desenvolvimento inicial, realizado localmente antes do histórico
  público no GitHub."
- Só fica no blog o que está de fato no projeto, ou assunto real da
  história. Relato do Matheus entra identificado como relato.
- Edição em post antigo preserva a data original (salvo correção pela
  regra acima). Não reaudite nem reclassifique o arquivo histórico por
  rotina; só o recorte afetado, se um fato novo mudar a base.

## Conteúdo e claims

Vale para o site inteiro, não só o blog. **Proibido afirmar sem
evidência executada e escopo declarado:**

- zero telemetria;
- offline total / nunca usa rede;
- sem vulnerabilidades / segurança absoluta;
- Windows totalmente validado;
- licenças resolvidas / produto open source enquanto a revisão não
  fechar;
- benchmark, data de lançamento, preço ou download que não existam.

Modelo local e provedor remoto têm fronteiras de dados diferentes:
inferência local depende de modelo e endpoint locais, e integrações
remotas podem receber o que for enviado a elas. Descreva o caminho dos
dados, não prometa o absoluto. Na dúvida entre uma frase forte e uma
verdadeira, fique com a verdadeira e registre a dúvida para o Matheus.

## O que NÃO fazer

- Não editar `docs/` nem `build/` à mão — são gerados; a próxima
  publicação sobrescreve.
- Não mesclar na `main` sem ordem do Matheus: merge é publicação.
- Não quebrar contraste AA nem o reduced motion (ver Design).
- Não publicar claim sem evidência (ver Conteúdo e claims).
- Não trocar o domínio canônico de `exvorn.tech` para `github.io`.
- Não atualizar dependência nem trocar o gerenciador de pacotes sem
  necessidade; o CI instala com Yarn `--frozen-lockfile`.
- Não commitar segredo, token ou credencial em arquivo nenhum.
- Não apagar post histórico nem reescrever data antiga fora do padrão
  de blog.
- Não mexer em `backend/`, `tests/`, `templates/` ou `memory/` sem
  ordem do Matheus — não fazem parte do site publicado.

## Checklist antes de mesclar

- [ ] A mudança está em branch própria, com PR descrevendo o que muda.
- [ ] `cd frontend && yarn install --frozen-lockfile` passa.
- [ ] `CI=true yarn test --watchAll=false` passa inteiro, incluindo
      `visual-contrast.test.js`.
- [ ] `yarn build` passa (lembre que ele regenera `docs/` localmente;
      não commite essa regeneração sem necessidade).
- [ ] Conferência visual renderizada das páginas afetadas (home, blog e
      preços no mínimo), em PT e EN, desktop e mobile.
- [ ] Contraste AA mantido e reduced motion respeitado.
- [ ] Textos PT e EN dizem a mesma coisa; `llms.txt` /
      `aether-updates-ai.md` atualizados se a copy mudou de forma
      relevante.
- [ ] Nenhum claim proibido novo; blog dentro do padrão de datas e
      conteúdo, imagens referenciadas existentes em `frontend/public/`.
- [ ] Matheus deu a ordem de mesclar/publicar.
