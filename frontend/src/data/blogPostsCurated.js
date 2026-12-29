// Arquivo de engenharia curado: 17 posts republicáveis selecionados dos 44
// históricos sob o padrão de datas/conteúdo (ver AGENTS.md na raiz do repo).
// Datas originais pré-GitHub mantidas; cada post traz a nota de arquivo.
// Sem campos *En: Blog.jsx usa os campos PT como fallback.
export const CURATED_ARCHIVE_POSTS = [
  {
    id: "v0.6.0-quintessence-ide-launch",
    historical: true,
    title: "AetherCore v0.6.0 — Quintessence: A Nossa IDE Nativa",
    excerpt: "Apresentamos o marco do Quintessence, nossa IDE local com Aether Chat nativo, controle de execução silenciosa e protocolo IPC JSON-RPC.",
    version: "v0.6.0",
    author: { name: "Matheus Peres", avatar: "/founder.jpg" },
    date: "15 de julho de 2026 · arquivo de engenharia",
    readTime: "2 min read",
    tags: ["Engenharia", "IDE", "Produto"],
    content: `> **Arquivo de engenharia.** Publicado originalmente em 15 de Julho de 2026 (data original mantida). Descreve o estado e as decisões da época, não o produto atual nem disponibilidade. O desenvolvimento inicial do AetherCore era local; o histórico público no GitHub começa depois (site em 2026-08-06, AetherCore em 2026-09-13). Afirmações absolutas foram suavizadas nesta republicação; claims de zero telemetria, offline total, ausência de vulnerabilidades, Windows validado ou licenças resolvidas não são feitos aqui.

**Resumo:** Apresentamos o marco do Quintessence, nossa IDE local com Aether Chat nativo, controle de execução silenciosa e protocolo IPC JSON-RPC.

### O Ecossistema Unificado

Temos o orgulho de anunciar o maior marco de engenharia do projeto até hoje: o marco de engenharia do **Quintessence**, nossa IDE integrada local-first. AetherCore e Quintessence agora trabalham em simbiose, compartilhando o mesmo Kernel de execução e o estado da sessão de trabalho.

Agora, o AetherCore Hub serve como a central de controle e cockpit, enquanto o Quintessence atua como o seu ambiente de escrita e manipulação de arquivos de alta performance.

![Quintessence IDE Home Page](/assets/img/blog/ide-quintessence.png)

---

### Principais Funcionalidades do Quintessence

- **Aether Chat Nativo**: A inteligência dos agentes diretamente na barra lateral da IDE, sem necessidade de janelas flutuantes ou troca de contextos.
- **Ponte IPC em Rust**: Comunicação extremamente rápida utilizando mensagens JSON-RPC 2.0 e NDJSON via stdin/stdout, eliminando totalmente a necessidade de abrir portas de rede locais vulneráveis.
- **Modo de Execução Silencioso**: Permite que os agentes executem comandos determinísticos rápidos sem poluir o log visual do usuário.
- **Inline Diff Avançado**: Revisão de código inteligente linha a linha com cores clássicas de papel e nanquim, permitindo aceitar ou rejeitar trechos propostos com um único clique.
- **Suporte a Open VSX**: Compatibilidade nativa com extensões padrão do mercado diretamente do registro aberto.
`,
  },
  {
    id: "v0.5.1-capability-guards-model-resolution",
    historical: true,
    title: "AetherCore v0.5.1 — Capability Guards e Resolução de Modelos",
    excerpt: "Validação preditiva de ferramentas por capacidade, hierarquia rígida de resolução de modelos locais e política de interrupção contra uploads na nuvem.",
    version: "v0.5.1",
    author: { name: "Matheus Peres", avatar: "/founder.jpg" },
    date: "6 de julho de 2026 · arquivo de engenharia",
    readTime: "2 min read",
    tags: ["Engenharia", "Modelos", "Segurança"],
    content: `> **Arquivo de engenharia.** Publicado originalmente em 06 de Julho de 2026 (data original mantida). Descreve o estado e as decisões da época, não o produto atual nem disponibilidade. O desenvolvimento inicial do AetherCore era local; o histórico público no GitHub começa depois (site em 2026-08-06, AetherCore em 2026-09-13). Afirmações absolutas foram suavizadas nesta republicação; claims de zero telemetria, offline total, ausência de vulnerabilidades, Windows validado ou licenças resolvidas não são feitos aqui.

**Resumo:** Validação preditiva de ferramentas por capacidade, hierarquia rígida de resolução de modelos locais e política de interrupção contra uploads na nuvem.

### Hierarquia e Isolamento de Modelos

Estabelecemos um sistema rigoroso de precedência que respeita as fronteiras de segurança quando um modelo é escolhido para atuar:
1. **Tarefas Específicas**: Regras amarradas diretamente a uma ação têm precedência máxima.
2. **Workflows**: Definições da sessão de trabalho.
3. **Padrão do Workspace**: O motor escolhido para o seu projeto isolado atual.
4. **Padrão Global**: O motor de segurança de fallback final.

*(Esta arquitetura garante que dados sensíveis de um projeto fechado não devem vazar para um modelo de nuvem acidentalmente se a precedência correta não for respeitada.)*

---

### Validação Preditiva (Capability Guards)

O motor de execução agora é "Fail-Fast". Antes de enviar comandos a qualquer inteligência artificial (seja local ou remota), o sistema inspeciona se aquele modelo possui as capacidades corretas exigidas pela tarefa.

Se for solicitada automação complexa (uso de ferramentas) a um modelo que foi configurado puramente para resumo de textos, o AetherCore aborta a execução instantaneamente e avisa o usuário, evitando o uso corrompido ou desperdício de tempo e processamento.

---

### Proteção Contra Quedas (Zero Fallback Silencioso)

Em alinhamento aos pilares de privacidade de dados do AetherCore, introduzimos a política de interrupção clara. Se um modelo local falhar por insuficiência de hardware ou erro, o AetherCore **não enviará os dados** para os servidores globais na nuvem silenciosamente, blindando a telemetria e o ciclo de vida do que é processado localmente.

---

### Melhorias de Observabilidade e Testes
- **provider_id na Telemetria**: O barramento de relatórios do \\\`ExecutionDashboard\\\` agora grava com exatidão o \\\`provider_id\\\` do motor ativo durante a sessão.
- **PluginRegistry**: Corrigimos a hidratação das dependências locais no registro de plugins, acelerando a execução de testes unitários em ambientes isolados.
`,
  },
  {
    id: "v0.5.0-workspace-scope-memory-kernel-v1",
    historical: true,
    title: "AetherCore v0.5.0 — Workspace Scope e Memory Kernel v1",
    excerpt: "Consolidação de WorkspaceScope contra Path Traversal, e lançamento do Memory Kernel com RAG híbrido (SQLite FTS5 + Embeddings).",
    version: "v0.5.0",
    author: { name: "Matheus Peres", avatar: "/founder.jpg" },
    date: "5 de julho de 2026 · arquivo de engenharia",
    readTime: "2 min read",
    tags: ["Engenharia", "Segurança", "Memória"],
    content: `> **Arquivo de engenharia.** Publicado originalmente em 05 de Julho de 2026 (data original mantida). Descreve o estado e as decisões da época, não o produto atual nem disponibilidade. O desenvolvimento inicial do AetherCore era local; o histórico público no GitHub começa depois (site em 2026-08-06, AetherCore em 2026-09-13). Afirmações absolutas foram suavizadas nesta republicação; claims de zero telemetria, offline total, ausência de vulnerabilidades, Windows validado ou licenças resolvidas não são feitos aqui.

**Resumo:** Consolidação de WorkspaceScope contra Path Traversal, e lançamento do Memory Kernel com RAG híbrido (SQLite FTS5 + Embeddings).

### Segurança e Isolamento de Execução

Consolidamos o **Workspace Isolation** e a governança da execução, reduzindo o risco de agentes acessar arquivos indevidos:
- **WorkspaceScope**: Módulo que converte e resolve caminhos absolutos e relativos, comparando com a raiz de permissão. Ele oferece proteção estrita contra *Path Traversal* (e.g. \\\`../../../Windows/System32\\\`) e bloqueia automaticamente diretórios de controle como \\\`.git/\\\`.
- **Níveis de Escopo**: Definidos três níveis: \\\`WorkspaceOnly\\\` (padrão seguro), \\\`CustomRoots\\\` (diretórios mapeados e aprovados) e \\\`FullComputer\\\` (acesso global sob auditoria severa). Workflows não podem realizar auto-elevação sem permissão humana explícita.

---

### AetherCore Memory Kernel v1

Lançamos o **Memory Kernel**, superando o conceito de "arquivos anexados" em memória através de um pipeline nativo e de alta velocidade:
- **SQLite FTS5**: SQLite armazena \\\`documents\\\` e \\\`document_chunks\\\` indexados por Full Text Search nativo (FTS5). Integramos hashes SHA256 para staleness checking, evitando reindexação de arquivos inalterados e gerenciando chunks órfãos automaticamente.
- **Retrieval Híbrido**: O pipeline combina busca textual (BM25) com busca semântica baseada em Cosine Similarity, armazenando embeddings no próprio SQLite. Conta com ingestion resiliente: se o gerador de embeddings estiver offline, o FTS5 continua funcionando como fallback.
- **ContextAssembler**: Recupera chunks respeitando o token budget e injeta no prompt do LLM referências e scores de proveniência precisos.

---

### Camada de Provedores Plugáveis e Armazenamento Vetorial
- **Desacoplamento de Providers**: Mapeamos múltiplos provedores de inferência atrás do \\\`OpenAICompatibleProvider\\\`. Com isso, o LocalAI foi rebaixado ao seu devido lugar de motor de inferência opcional e isolado do Kernel.
- **key_vault Criptografado**: O armazenamento de chaves de API locais/nuvem (LM Studio, Ollama Proxy, Anthropic, OpenAI) passa a utilizar criptografia simétrica local.
- **Embeddings JSON f32**: A tabela de embeddings semânticos armazena vetores flutuantes \\\`f32\\\` diretamente em formato JSON serializado nativamente no SQLite.
`,
  },
  {
    id: "v0.4.1-aether-runtime-kernel-validacao-rust",
    historical: true,
    title: "AetherCore v0.4.1 — Aether Runtime Kernel e Validação Rust",
    excerpt: "Formalização da camada Rust de baixo nível como Aether Runtime Kernel, e passagem limpa em mais de 750 testes de unidade do workspace.",
    version: "v0.4.1",
    author: { name: "Matheus Peres", avatar: "/founder.jpg" },
    date: "25 de junho de 2026 · arquivo de engenharia",
    readTime: "1 min read",
    tags: ["Engenharia", "Rust", "Kernel"],
    content: `> **Arquivo de engenharia.** Publicado originalmente em 25 de Junho de 2026 (data original mantida). Descreve o estado e as decisões da época, não o produto atual nem disponibilidade. O desenvolvimento inicial do AetherCore era local; o histórico público no GitHub começa depois (site em 2026-08-06, AetherCore em 2026-09-13). Afirmações absolutas foram suavizadas nesta republicação; claims de zero telemetria, offline total, ausência de vulnerabilidades, Windows validado ou licenças resolvidas não são feitos aqui.

**Resumo:** Formalização da camada Rust de baixo nível como Aether Runtime Kernel, e passagem limpa em mais de 750 testes de unidade do workspace.

### Formalização do Aether Runtime Kernel

Adotamos formalmente a nomenclatura **Aether Runtime Kernel** para a camada de execução local desenvolvida em Rust. Esse kernel centraliza o ciclo de vida do Ollama/GLM, o roteamento de sessões locais, a verificação ARL de ferramentas e o isolamento de sandboxes corporativas.

---

### Bateria de Testes e Otimização do GLM

- **750+ Testes Aprovados:** Validamos a integridade do Kernel rodando testes completos de workspace (crates \\\`api\\
`,
  },
  {
    id: "frontend-dinamico-design-system",
    historical: true,
    title: "Frontend Dinâmico e Novo Design System do AetherCore",
    excerpt: "Adaptação do novo frontend em CEF para representar sessões, documentos, ARL, atividades reais, permissões e estado do runtime Rust.",
    version: "Arquivo de engenharia",
    author: { name: "Matheus Peres", avatar: "/founder.jpg" },
    date: "30 de maio de 2026 · arquivo de engenharia",
    readTime: "1 min read",
    tags: ["Engenharia", "Frontend", "Design"],
    content: `> **Arquivo de engenharia.** Publicado originalmente em 30 de Maio de 2026 (data original mantida). Descreve o estado e as decisões da época, não o produto atual nem disponibilidade. O desenvolvimento inicial do AetherCore era local; o histórico público no GitHub começa depois (site em 2026-08-06, AetherCore em 2026-09-13). Afirmações absolutas foram suavizadas nesta republicação; claims de zero telemetria, offline total, ausência de vulnerabilidades, Windows validado ou licenças resolvidas não são feitos aqui.

**Resumo:** Adaptação do novo frontend em CEF para representar sessões, documentos, ARL, atividades reais, permissões e estado do runtime Rust.

### Novo Frontend Conectado ao Runtime Real

Um template visual interno foi adaptado para se tornar a nova face do AetherCore dentro do runtime CEF. A mudança não foi apenas estética: a interface passou a representar estados reais do produto.

- **Sessões e Documentos**: A sidebar e o shell passam a refletir conversas, documentos e contexto de workspace.
- **Atividades Reais**: O drawer de atividades consome eventos do backend, incluindo \\\`agent_task\\
`,
  },
  {
    id: "v0.3.5-telegram-teclado-interativo",
    historical: true,
    title: "Teclado Interativo no Gateway Telegram",
    excerpt: "O gateway Telegram ganhou menu operacional para seleção de modelo, status e ações administrativas sem depender apenas de comandos digitados.",
    version: "v0.3.5",
    author: { name: "Matheus Peres", avatar: "/founder.jpg" },
    date: "28 de fevereiro de 2026 · arquivo de engenharia",
    readTime: "2 min read",
    tags: ["Engenharia", "Telegram", "Produto"],
    content: `> **Arquivo de engenharia.** Publicado originalmente em 28 de Fevereiro de 2026 (data original mantida). Arquivo do desenvolvimento inicial, realizado localmente antes do histórico público no GitHub. Descreve o estado e as decisões da época, não o produto atual nem disponibilidade. Afirmações absolutas foram suavizadas nesta republicação; claims de zero telemetria, offline total, ausência de vulnerabilidades, Windows validado ou licenças resolvidas não são feitos aqui.

**Resumo:** O gateway Telegram ganhou menu operacional para seleção de modelo, status e ações administrativas sem depender apenas de comandos digitados.

### Operação Mais Clara Pelo Telegram

O gateway Telegram do AetherCore recebeu um teclado interativo para reduzir fricção operacional. Em vez de depender apenas da memorização de comandos, o usuário pode acionar opções administrativas e de modelo por botões.

- **Seleção de Modelo**: Atalho para escolher o modo local ou o modelo pelo chat.
- **Status e Menu**: Opções guiadas de modelo, status, reset e ajuda.
- **Segurança mantida**: allowlist de chats e long polling, sem webhook público. Ferramentas locais ficam desligadas por padrão e só entram se o usuário ligar o tool calling, podendo bloquear conjuntos de ferramentas na configuração.

---

### Complemento ao Desktop

Essa rodada não substitui a interface principal do AetherCore. Ela melhora o canal auxiliar de operação e mantém a superfície Telegram como uma extensão controlada do ecossistema.
`,
  },
  {
    id: "sandbox-workspaces-portabilidade",
    historical: true,
    title: "Sandbox de Workspaces e Estado Portátil",
    excerpt: "Centralização de chaves, configurações e caches do navegador embutido dentro de um sandbox portátil isolado por escopo.",
    version: "Arquivo de engenharia",
    author: { name: "Matheus Peres", avatar: "/founder.jpg" },
    date: "5 de novembro de 2025 · arquivo de engenharia",
    readTime: "2 min read",
    tags: ["Engenharia", "Sandbox", "Privacidade"],
    content: `> **Arquivo de engenharia.** Publicado originalmente em 05 de Novembro de 2025 (data original mantida). Descreve o estado e as decisões da época, não o produto atual nem disponibilidade. O desenvolvimento inicial do AetherCore era local; o histórico público no GitHub começa depois (site em 2026-08-06, AetherCore em 2026-09-13). Afirmações absolutas foram suavizadas nesta republicação; claims de zero telemetria, offline total, ausência de vulnerabilidades, Windows validado ou licenças resolvidas não são feitos aqui.

**Resumo:** Centralização de chaves, configurações e caches do navegador embutido dentro de um sandbox portátil isolado por escopo.

### Portabilidade e Isolamento de Dados

Para garantir que informações confidenciais corporativas e metadados de projetos fiquem contidos na pasta portátil do aplicativo, o AetherCore centraliza todas as suas estruturas sob uma árvore isolada no diretório ativo de workspaces:
- **Armazenamento de credenciais**: O armazenamento de credenciais seguras e chaves de criptografia fica confinado dentro do sandbox portátil de cada projeto.
- **Isolamento de Cache e Logs**: Caches internos da interface visual, logs de execução do agente e memórias standalone residem na área restrita do workspace ativo.
- **Segurança Restrita de Arquivos**: Quando as políticas de governança estão ativas, as ferramentas de sistema ficam estritamente limitadas ao diretório de trabalho corrente, prevenindo que o agente leia ou altere arquivos confidenciais fora da área autorizada.
`,
  },
  {
    id: "mvp-conselho-agente-aether",
    historical: true,
    title: "MVP do Conselho do Agente Aether",
    excerpt: "Estrutura avançada de deliberação local-first unindo participantes especializados com registro histórico.",
    version: "Arquivo de engenharia",
    author: { name: "Matheus Peres", avatar: "/founder.jpg" },
    date: "20 de setembro de 2025 · arquivo de engenharia",
    readTime: "1 min read",
    tags: ["Engenharia", "Agentes", "Produto"],
    content: `> **Arquivo de engenharia.** Publicado originalmente em 20 de Setembro de 2025 (data original mantida). Descreve o estado e as decisões da época, não o produto atual nem disponibilidade. O desenvolvimento inicial do AetherCore era local; o histórico público no GitHub começa depois (site em 2026-08-06, AetherCore em 2026-09-13). Afirmações absolutas foram suavizadas nesta republicação; claims de zero telemetria, offline total, ausência de vulnerabilidades, Windows validado ou licenças resolvidas não são feitos aqui.

**Resumo:** Estrutura avançada de deliberação local-first unindo participantes especializados com registro histórico.

### Decisões Inteligentes por Conselho Descentralizado

O módulo de planejamento do agente Aether foi evoluído para suportar uma estrutura de conselho local-first. Em vez de depender de uma inferência linear simples, o agente consulta múltiplos avaliadores semânticos locais paralelamente para estruturar a melhor resposta:
- **Múltiplos Participantes**: Combina o processamento analítico do motor local com loops ReAct e modelos extras configurados por perfil de projeto.
- **Registro de auditoria**: Toda deliberação colhida, notas de votação dos modelos e planos propostos são armazenados em um livro estruturado (*ledger*) dentro do cofre de segurança ativo do workspace, assegurando rastreabilidade total.
`,
  },
  {
    id: "manipulacao-nativa-xlsx-bi",
    historical: true,
    title: "Manipulação Nativa de XLSX (BI) e Segurança ARL",
    excerpt: "Geração e leitura de planilhas financeiras locais integradas ao registro de ferramentas com barramento de segurança.",
    version: "Arquivo de engenharia",
    author: { name: "Matheus Peres", avatar: "/founder.jpg" },
    date: "15 de agosto de 2025 · arquivo de engenharia",
    readTime: "1 min read",
    tags: ["Engenharia", "Ferramentas", "Segurança"],
    content: `> **Arquivo de engenharia.** Publicado originalmente em 15 de Agosto de 2025 (data original mantida). Descreve o estado e as decisões da época, não o produto atual nem disponibilidade. O desenvolvimento inicial do AetherCore era local; o histórico público no GitHub começa depois (site em 2026-08-06, AetherCore em 2026-09-13). Afirmações absolutas foram suavizadas nesta republicação; claims de zero telemetria, offline total, ausência de vulnerabilidades, Windows validado ou licenças resolvidas não são feitos aqui.

**Resumo:** Geração e leitura de planilhas financeiras locais integradas ao registro de ferramentas com barramento de segurança.

### Ferramentas Nativas de BI

Incorporamos motores de altíssima performance para planilhas locais diretamente no núcleo de processamento do AetherCore:
- **Leitura Avançada**: Permite o parsing rápido de tabelas locais contendo dados numéricos ou contábeis.
- **Escrita Estruturada**: Habilita a escrita e consolidação de relatórios complexos, formatações e fórmulas em planilhas.
- **Integração com ARL**: Ações de alteração de planilhas locais disparam resumos visuais no painel de governança, assegurando que o agente não grave dados sem autorização expressa.
`,
  },
  {
    id: "cef-webview-padrao",
    historical: true,
    title: "CEF WebView como WebView Padrão do Desktop",
    excerpt: "Uso do Chromium Embedded Framework para renderização local ágil de assets sem dependência de localhost ou rede.",
    version: "Arquivo de engenharia",
    author: { name: "Matheus Peres", avatar: "/founder.jpg" },
    date: "25 de julho de 2025 · arquivo de engenharia",
    readTime: "1 min read",
    tags: ["Engenharia", "Desktop", "CEF"],
    content: `> **Arquivo de engenharia.** Publicado originalmente em 25 de Julho de 2025 (data original mantida). Descreve o estado e as decisões da época, não o produto atual nem disponibilidade. O desenvolvimento inicial do AetherCore era local; o histórico público no GitHub começa depois (site em 2026-08-06, AetherCore em 2026-09-13). Afirmações absolutas foram suavizadas nesta republicação; claims de zero telemetria, offline total, ausência de vulnerabilidades, Windows validado ou licenças resolvidas não são feitos aqui.

**Resumo:** Uso do Chromium Embedded Framework para renderização local ágil de assets sem dependência de localhost ou rede.

### WebView Embarcado de Alta Performance

Promovemos o Chromium Embedded Framework (CEF) a WebView padrão para visualização no aplicativo conversacional de desktop:
- **Isolamento de Rede**: O frontend e seus estilos são carregados localmente via protocolo de arquivos embarcados, reduzindo dependências de servidores localhost locais ou de conexões externas de rede.
- **Ponte IPC Exclusiva**: A troca de mensagens assíncronas entre a visualização gráfica e o motor nativo em Rust opera em canal interno e direto de comunicação, viabilizando interfaces frameless modernas e responsivas.
`,
  },
  {
    id: "v0.1.3-gateway-telegram",
    historical: true,
    title: "Gateway Telegram",
    excerpt: "Comunicação nativa via long polling, sem webhooks públicos e restrita a chats autorizados.",
    version: "v0.1.3",
    author: { name: "Matheus Peres", avatar: "/founder.jpg" },
    date: "18 de junho de 2025 · arquivo de engenharia",
    readTime: "1 min read",
    tags: ["Engenharia", "Telegram", "Integrações"],
    content: `> **Arquivo de engenharia.** Publicado originalmente em 18 de Junho de 2025 (data original mantida). Arquivo do desenvolvimento inicial, realizado localmente antes do histórico público no GitHub. Descreve o estado e as decisões da época, não o produto atual nem disponibilidade. Afirmações absolutas foram suavizadas nesta republicação; claims de zero telemetria, offline total, ausência de vulnerabilidades, Windows validado ou licenças resolvidas não são feitos aqui.

**Resumo:** Comunicação nativa via long polling, sem webhooks públicos e restrita a chats autorizados.

### Integração com Dispositivos Móveis

Desenvolvemos um módulo nativo standalone para interações através de chat móvel:
- **Conexão Inversa**: O gateway opera localmente por meio de comunicação ativa do cliente (long polling), sem exigir endereços IP públicos ou abertura de webhooks.
- **Dois modos, escolha do usuário**: por padrão o gateway roda em modo conversacional puro, sem ferramentas locais. Ligando o tool calling na configuração, o mesmo chat passa a usar as ferramentas do Kernel para trabalhar pelo celular, com conjuntos de ferramentas bloqueáveis pelo usuário e ferramentas sensíveis barradas sem aprovação. O acesso é limitado por lista de chats autorizados e as mensagens trafegam pelo Telegram.
`,
  },
  {
    id: "arl-reliability-layer",
    historical: true,
    title: "Aether Reliability Layer (ARL) e Guardrails",
    excerpt: "Supervisão transparente, redação de credenciais confidenciais locais e perfis granulares de privacidade.",
    version: "Arquivo de engenharia",
    author: { name: "Matheus Peres", avatar: "/founder.jpg" },
    date: "12 de maio de 2025 · arquivo de engenharia",
    readTime: "1 min read",
    tags: ["Engenharia", "Segurança", "Privacidade"],
    content: `> **Arquivo de engenharia.** Publicado originalmente em 12 de Maio de 2025 (data original mantida). Descreve o estado e as decisões da época, não o produto atual nem disponibilidade. O desenvolvimento inicial do AetherCore era local; o histórico público no GitHub começa depois (site em 2026-08-06, AetherCore em 2026-09-13). Afirmações absolutas foram suavizadas nesta republicação; claims de zero telemetria, offline total, ausência de vulnerabilidades, Windows validado ou licenças resolvidas não são feitos aqui.

**Resumo:** Supervisão transparente, redação de credenciais confidenciais locais e perfis granulares de privacidade.

### Governança sobre Comportamento de IA

Desenvolvemos a Aether Reliability Layer (ARL), responsável por proteger o usuário e registrar auditorias transparentes locais:
- **Supervisão Proativa**: Redação automatizada de segredos comuns, tokens e dados sensíveis antes de qualquer exibição conversacional.
- **Privacidade Granular**: O usuário pode optar por diferentes perfis de retenção, variando desde o arquivamento corporativo completo para auditoria até o modo puramente efêmero (sem rastro de conversas).
- **Sanitização de Entrada**: Filtros internos eliminam caracteres de controle invisíveis e tentativas de injeção em inputs antes do processamento.
`,
  },
  {
    id: "ferramentas-permissoes-sandbox",
    historical: true,
    title: "Ferramentas, Permissões e Sandbox Nativo",
    excerpt: "Estruturação dos perfis de governança operacional e confinamento estrito de comandos do agente.",
    version: "Arquivo de engenharia",
    author: { name: "Matheus Peres", avatar: "/founder.jpg" },
    date: "10 de fevereiro de 2025 · arquivo de engenharia",
    readTime: "1 min read",
    tags: ["Engenharia", "Segurança", "Sandbox"],
    content: `> **Arquivo de engenharia.** Publicado originalmente em 10 de Fevereiro de 2025 (data original mantida). Descreve o estado e as decisões da época, não o produto atual nem disponibilidade. O desenvolvimento inicial do AetherCore era local; o histórico público no GitHub começa depois (site em 2026-08-06, AetherCore em 2026-09-13). Afirmações absolutas foram suavizadas nesta republicação; claims de zero telemetria, offline total, ausência de vulnerabilidades, Windows validado ou licenças resolvidas não são feitos aqui.

**Resumo:** Estruturação dos perfis de governança operacional e confinamento estrito de comandos do agente.

### Contenção e Políticas de Execução

Criamos os três principais perfis de comportamento que ditam a autonomia do agente conversacional na máquina do usuário:
1. **Modo Consulta (Read-Only)**: O agente pode apenas buscar referências e ler diretórios autorizados.
2. **Modo Interativo (Require-Approval)**: O agente pode sugerir edições e propor a execução de tarefas, exigindo aprovação humana visual para qualquer ação real.
3. **Autonomia Confiada (Full-Access)**: Permite a execução contínua para tarefas automatizadas em diretórios isolados.
`,
  },
  {
    id: "plugins-skills-mcp-slash",
    historical: true,
    title: "Plugins, Skills, MCP e Slash Commands",
    excerpt: "Personalização flexível via manifestos JSON assíncronos e integração de contextos externos via MCP.",
    version: "Arquivo de engenharia",
    author: { name: "Matheus Peres", avatar: "/founder.jpg" },
    date: "22 de janeiro de 2025 · arquivo de engenharia",
    readTime: "1 min read",
    tags: ["Engenharia", "Plugins", "MCP"],
    content: `> **Arquivo de engenharia.** Publicado originalmente em 22 de Janeiro de 2025 (data original mantida). Descreve o estado e as decisões da época, não o produto atual nem disponibilidade. O desenvolvimento inicial do AetherCore era local; o histórico público no GitHub começa depois (site em 2026-08-06, AetherCore em 2026-09-13). Afirmações absolutas foram suavizadas nesta republicação; claims de zero telemetria, offline total, ausência de vulnerabilidades, Windows validado ou licenças resolvidas não são feitos aqui.

**Resumo:** Personalização flexível via manifestos JSON assíncronos e integração de contextos externos via MCP.

### Ecossistema Personalizável Local-First

Introduzimos a camada de extensibilidade dinâmica que permite customizar o comportamento do AetherCore sem abrir mão da segurança física:
- **Carregamento Assíncrono**: Suporte a manifestos de configuração para empacotar novas habilidades de IA de forma limpa.
- **Protocolo MCP**: Conectores nativos baseados no Model Context Protocol para integrar contextos e bases de dados locais com facilidade.
- **Comandos Slash rápidos**: Interceptação instantânea de comandos úteis de controle no chat (ex: consulta de status do sandbox).
`,
  },
  {
    id: "workspaces-documentos-rag",
    historical: true,
    title: "Workspaces, Documentos e RAG Local",
    excerpt: "Persistência física de dados de projetos e motor de conhecimento vetorial local e governado.",
    version: "Arquivo de engenharia",
    author: { name: "Matheus Peres", avatar: "/founder.jpg" },
    date: "5 de janeiro de 2025 · arquivo de engenharia",
    readTime: "1 min read",
    tags: ["Engenharia", "RAG", "Documentos"],
    content: `> **Arquivo de engenharia.** Publicado originalmente em 05 de Janeiro de 2025 (data original mantida). Descreve o estado e as decisões da época, não o produto atual nem disponibilidade. O desenvolvimento inicial do AetherCore era local; o histórico público no GitHub começa depois (site em 2026-08-06, AetherCore em 2026-09-13). Afirmações absolutas foram suavizadas nesta republicação; claims de zero telemetria, offline total, ausência de vulnerabilidades, Windows validado ou licenças resolvidas não são feitos aqui.

**Resumo:** Persistência física de dados de projetos e motor de conhecimento vetorial local e governado.

### Gestão de Conhecimento Corporativo Privado

Habilitamos a fundação de workspaces locais para processamento governado de dados:
- **Encapsulamento por Workspace**: Cada diretório de projeto gerencia seu próprio cofre de documentos e histórico persistente de forma isolada.
- **Mapeamento Semântico Local**: Geração local de embeddings vetoriais na máquina do usuário, permitindo buscas contextuais avançadas em arquivos corporativos confidenciais sem depender de rede para a busca local.
`,
  },
  {
    id: "roteamento-modelos-uplinks",
    historical: true,
    title: "Roteamento de Modelos e Uplinks Explícitos",
    excerpt: "Separação visível entre a inferência local de segurança e roteamentos cloud opcionais de terceiros.",
    version: "Arquivo de engenharia",
    author: { name: "Matheus Peres", avatar: "/founder.jpg" },
    date: "15 de dezembro de 2024 · arquivo de engenharia",
    readTime: "1 min read",
    tags: ["Engenharia", "Modelos", "Privacidade"],
    content: `> **Arquivo de engenharia.** Publicado originalmente em 15 de Dezembro de 2024 (data original mantida). Descreve o estado e as decisões da época, não o produto atual nem disponibilidade. O desenvolvimento inicial do AetherCore era local; o histórico público no GitHub começa depois (site em 2026-08-06, AetherCore em 2026-09-13). Afirmações absolutas foram suavizadas nesta republicação; claims de zero telemetria, offline total, ausência de vulnerabilidades, Windows validado ou licenças resolvidas não são feitos aqui.

**Resumo:** Separação visível entre a inferência local de segurança e roteamentos cloud opcionais de terceiros.

### Transparência e Soberania de Processamento

Definimos com clareza o roteamento de processamento do assistente:
- **Motor de IA Local**: Definição da inferência local de cofre como padrão para tarefas que lidam com códigos ou arquivos confidenciais.
- **Uplinks Cloud**: Modelos baseados em nuvem de terceiros são classificados explicitamente como conexões de rede externas, exigindo autorização ativa do usuário para envio de dados.
`,
  },
  {
    id: "primeiro-nucleo-desktop",
    historical: true,
    title: "Primeiro Núcleo Desktop AetherCore",
    excerpt: "Desenvolvimento do shell nativo desktop e da ponte de comunicação local-first.",
    version: "Arquivo de engenharia",
    author: { name: "Matheus Peres", avatar: "/founder.jpg" },
    date: "10 de novembro de 2024 · arquivo de engenharia",
    readTime: "1 min read",
    tags: ["Engenharia", "Desktop", "História"],
    content: `> **Arquivo de engenharia.** Publicado originalmente em 10 de Novembro de 2024 (data original mantida). Descreve o estado e as decisões da época, não o produto atual nem disponibilidade. O desenvolvimento inicial do AetherCore era local; o histórico público no GitHub começa depois (site em 2026-08-06, AetherCore em 2026-09-13). Afirmações absolutas foram suavizadas nesta republicação; claims de zero telemetria, offline total, ausência de vulnerabilidades, Windows validado ou licenças resolvidas não são feitos aqui.

**Resumo:** Desenvolvimento do shell nativo desktop e da ponte de comunicação local-first.

### O Nascimento de um Assistente Privado

Demos o primeiro passo na criação de um assistente verdadeiramente local-first:
- **Shell Nativo Desktop**: Desenvolvimento da estrutura da janela gráfica básica e da ponte conversacional nativa de comunicação.
- **Visão Soberana**: Construir uma inteligência de agente ágil projetada para rodar localmente e dar ao usuário corporativo controle sobre suas tarefas intelectuais.
`,
  },
];
