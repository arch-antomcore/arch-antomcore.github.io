export const BLOG_POSTS = [
  {
    id: "aethercore-privacy-boundaries-2026-12",
    title: "IA local e transparência: saiba para onde vai seu pedido",
    titleEn: "Local AI and transparency: know where your prompt goes",
    excerpt: "Com um modelo local configurado, a inferência pode acontecer no dispositivo. Em provedores remotos, o conteúdo enviado segue para o serviço escolhido. Nosso objetivo é reduzir telemetria onde possível e publicar evidência antes de fazer uma promessa ampla.",
    excerptEn: "With a local model configured, inference may run on-device. With a remote provider, submitted content goes to the service you selected. Our goal is to reduce telemetry where possible and publish evidence before making a blanket promise.",
    version: "Nota de produto · 2026.12",
    author: { name: "Matheus Peres", avatar: "/founder.jpg" },
    date: "20 de dezembro de 2026 · nota de produto",
    dateEn: "December 20, 2026 · product note",
    readTime: "4 min read",
    tags: ["Privacidade", "Local-first", "Beta"],
    content: `### Privacidade começa pelo caminho dos dados

O AetherCore pode ser configurado para trabalhar com modelos locais ou provedores externos. Com um modelo e endpoint locais configurados, a inferência pode ocorrer no dispositivo. Quando você escolhe um provedor remoto, o conteúdo incluído no pedido de inferência segue para aquele serviço. A escolha do modelo muda essa fronteira; não prova, por si só, que o restante do aplicativo não usa a rede.

### O que queremos dizer com menos telemetria

Nosso objetivo é reduzir telemetria sempre que isso for tecnicamente possível e tornar qualquer tráfego necessário claro. Isso inclui separar pedidos enviados ao provedor, atualizações e diagnósticos, em vez de juntar tudo sob um rótulo genérico.

### Por que ainda não dizemos “zero telemetria”

Uma promessa absoluta precisa ser verificada no pacote exato que as pessoas vão instalar. Precisamos observar a primeira execução, as configurações, os fluxos de erro e atualização, além de distinguir inferência local de chamadas a serviços externos. Uma captura de uma sessão ou de um checkout não prova o comportamento de todas as versões.

### Como vamos publicar a evidência

Antes do beta, queremos registrar a versão e o hash do pacote, o destino e a finalidade de cada conexão observada e quais controles a pessoa pode usar. Não publicaremos prompts ou dados pessoais nos recibos. Até essa revisão do pacote, “zero telemetria” continua sendo uma meta para onde for possível, não uma afirmação global comprovada.

### O que você pode fazer agora

Confira o modelo e o endpoint selecionados, use dados sintéticos ao avaliar um fluxo novo e confirme quais arquivos e ferramentas entram no pedido. Se escolher um serviço remoto, revise também as regras de dados daquele provedor.`,
    contentEn: `### Privacy starts with the data path

AetherCore can be configured to work with local models or external providers. With a local model and endpoint configured, inference may run on-device. When you choose a remote provider, the content included in the inference request goes to that service. Choosing a model changes this boundary; by itself, it does not prove that the rest of the application never uses the network.

### What we mean by less telemetry

Our goal is to reduce telemetry wherever technically possible and make any necessary traffic clear. That means separating provider requests, updates, and diagnostics instead of grouping everything under a vague label.

### Why we do not yet say “zero telemetry”

An absolute promise has to be verified against the exact package people will install. We need to observe first run, settings, error and update flows, and distinguish local inference from calls to external services. A capture from one session or checkout cannot prove the behavior of every version.

### How we will publish the evidence

Before beta, we want to record the package version and hash, the destination and purpose of each observed connection, and the controls available to the user. We will not publish prompts or personal data in those receipts. Until the package review is complete, “zero telemetry” remains a goal wherever possible, not a proven global claim.

### What you can do today

Check the selected model and endpoint, use synthetic data when evaluating a new workflow, and confirm which files and tools are included in a request. If you choose a remote service, review that provider’s data terms too.`,
  },
  {
    id: "aethercore-model-continuity-2026-12",
    title: "Trocar de modelo sem recomeçar? O desafio da continuidade.",
    titleEn: "Switching models without starting over: the continuity challenge",
    excerpt: "A meta é continuar uma tarefa no mesmo workspace ao trocar de provedor. O fluxo real entre modelos ainda precisa passar pela validação do candidato de beta.",
    excerptEn: "The goal is to continue a task in the same workspace when switching providers. A real model-to-model flow still needs validation on the beta candidate.",
    version: "Nota de engenharia · 2026.12",
    author: { name: "Matheus Peres", avatar: "/founder.jpg" },
    date: "20 de dezembro de 2026 · nota de engenharia",
    dateEn: "December 20, 2026 · engineering note",
    readTime: "4 min read",
    tags: ["Arquitetura", "Modelos", "Beta"],
    content: `### A pergunta por trás do produto

Quando uma tarefa começa com um modelo e a pessoa escolhe outro depois, o trabalho deveria recomeçar? O AetherCore explora uma experiência em que conversa, arquivos e ferramentas ficam no mesmo workspace, enquanto o provedor de inferência pode ser escolhido conforme a tarefa.

### O princípio de continuidade

O objetivo é manter um workspace como ponto de trabalho e permitir escolher outro modelo conforme a tarefa. Trocar de provedor, por si só, não garante continuidade: precisamos verificar qual histórico chega ao próximo modelo, o que ele recupera e quais ferramentas continuam disponíveis.

### O que ainda precisa ser validado

O smoke real de continuação entre dois modelos Ollama no candidato de beta ainda não foi concluído. Também precisamos avaliar qualidade, contexto recuperado, chamadas de ferramenta e diferenças entre provedores. Capacidades e formatos variam; não prometemos que todo modelo executará todas as ferramentas.

### A fronteira dos dados

Com um modelo ou endpoint local selecionado, a inferência pode ocorrer no dispositivo. Ao escolher um serviço externo, o conteúdo incluído no pedido é enviado ao serviço configurado. Confira o destino antes de usar informações reais.

### Como vamos apresentar resultados

Quando a troca A→B for testada no candidato exato, vamos registrar a versão, a tarefa de teste, o que foi preservado e as limitações observadas. Até lá, continuidade entre provedores é uma meta de produto em validação, não um resultado comprovado.`,
    contentEn: `### The question behind the product

When a task starts with one model and someone chooses another later, should the work have to start over? AetherCore explores an experience where conversation, files, and tools stay in one workspace while the inference provider can be selected for the task.

### The continuity principle

The goal is to keep one workspace as the place where work happens while letting people choose another model for the task. Switching providers alone does not guarantee continuity: we need to verify what history reaches the next model, what it can recover, and which tools remain available.

### What still needs validation

The real continuation smoke test between two Ollama models on the beta candidate has not been completed. We still need to evaluate output quality, recovered context, tool calls, and provider differences. Capabilities and formats vary; we do not claim every model can run every tool.

### The data boundary

With a local model or endpoint selected, inference may run on the device. When an external service is selected, the content included in the request is sent to that configured service. Check the destination before using real information.

### How we will report results

Once the A-to-B switch is tested on the exact candidate, we will record the version, test task, what carried over, and the observed limitations. Until then, provider continuity is a product goal under validation, not a proven result.`,
  },
  {
    id: "aethercore-beta-status-2026-11",
    title: "AetherCore: um registro de engenharia de novembro",
    titleEn: "AetherCore: an engineering snapshot from November",
    excerpt: "Um registro histórico das etapas iniciais do projeto. Não representa validação atual nem cobre a distribuição do beta.",
    excerptEn: "A historical record of the project’s early engineering work. It does not represent current validation or beta distribution readiness.",
    version: "Snapshot histórico · 2026.11",
    author: { name: "Matheus Peres", avatar: "/founder.jpg" },
    date: "6 de novembro de 2026 · snapshot de avaliação",
    dateEn: "November 6, 2026 · evaluation snapshot",
    readTime: "3 min read",
    tags: ["Engenharia", "Rust", "Produto"],
    content: `### Um registro datado

Em 6 de novembro de 2026, registramos uma rodada focada de validação. Este post não liga aqueles resultados a um SHA e logs públicos verificáveis; por isso não os apresentamos como evidência da versão atual.

### Como ler este registro

Este post registra uma revisão pontual de 6 de novembro, sem ligar os resultados a um SHA e recibos públicos. O escopo e o estado do produto mudam entre candidatos; use evidência vinculada à versão para avaliar a prontidão atual.`,
    contentEn: `### A dated record

On November 6, 2026, we recorded a focused validation round. This post does not link those results to a publicly verifiable SHA and logs, so we do not present them as evidence for the current version.

### How to read this record

This post records a focused review from November 6 without linking its results to a public SHA and receipts. Scope and product status change between candidates; use version-linked evidence to assess current readiness.`,
  },
  {
    id: "aethercore-data-paths",
    title: "Local-first: entenda o caminho dos dados",
    titleEn: "Local-first: understand the data path",
    excerpt: "Um modelo local e uma API remota têm fronteiras diferentes. A configuração determina o que pode sair do dispositivo.",
    excerptEn: "A local model and a remote API have different boundaries. Configuration determines what may leave the device.",
    version: "Guia do beta",
    author: { name: "Matheus Peres", avatar: "/founder.jpg" },
    date: "6 de novembro de 2026 · guia do beta",
    dateEn: "November 6, 2026 · beta guide",
    readTime: "3 min read",
    tags: ["Privacidade", "Arquitetura", "Beta"],
    content: `### O que local-first quer dizer aqui

O AetherCore pode ser configurado para usar modelos locais ou provedores externos. Um modelo local pode processar a inferência no dispositivo; atualizações, integrações e serviços remotos ainda podem usar a rede.

### Antes de incluir dados reais

- Confira o modelo selecionado e quem o opera.
- Verifique quais arquivos entram no workspace e quais dados são encaminhados à API.
- Teste controles de aprovação e registros na tarefa concreta.
- Comece com dados de teste para conferir qualidade e comportamento do fluxo.

Com um modelo e endpoint locais configurados, a inferência pode ocorrer no dispositivo. Confirme a configuração e as integrações antes de usar dados sensíveis; outros serviços ainda podem acessar a rede.
`,
    contentEn: `### What local-first means here

AetherCore can be configured to use local models or external providers. A local model may process inference on-device; updates, integrations, and remote services may still use the network.

### Before including real data

- Check the selected model and who operates it.
- Verify which files enter the workspace and what data is routed to an API.
- Test approval controls and records on the actual task.
- Start with test data to check output quality and workflow behavior.

With a local model and endpoint configured, inference may run on-device. Confirm the setup and integrations before using sensitive data; other services may still access the network.
`,
  },
  {
    id: "aethercore-impact-measurement",
    title: "IA e impacto ambiental: medir antes de afirmar",
    titleEn: "AI and environmental impact: measure before claiming",
    excerpt: "Como vamos medir energia por tarefa e comparar configurações locais e remotas sem inventar economia.",
    excerptEn: "How we will measure energy per task and compare local and remote configurations with a reproducible method.",
    version: "Métrica proposta",
    author: { name: "Matheus Peres", avatar: "/founder.jpg" },
    date: "6 de novembro de 2026 · método proposto",
    dateEn: "November 6, 2026 · proposed method",
    readTime: "2 min read",
    tags: ["Sustentabilidade", "Métricas", "Pesquisa"],
    content: `### A hipótese

Executar inferência no dispositivo muda onde a computação acontece. O efeito ambiental depende do modelo, hardware, duração, utilização, matriz elétrica, vida útil e do serviço remoto usado como comparação.

### Como comparar

1. Definir uma tarefa e um nível de qualidade equivalentes.
2. Medir Wh por tarefa e o tempo ocioso do equipamento.
3. Registrar hardware, modelo, duração e fonte de energia.
4. Publicar método, incertezas e limitações.

Vamos publicar resultados quando houver medições reproduzíveis, com contexto suficiente para que outra equipe possa repetir a comparação.
`,
    contentEn: `### The hypothesis

Running inference on-device changes where computation happens. Environmental impact depends on model, hardware, duration, utilization, electricity mix, equipment lifetime, and the remote service used for comparison.

### How to compare

1. Define an equivalent task and quality level.
2. Measure Wh per task and device idle time.
3. Record hardware, model, duration, and energy source.
4. Publish the method, uncertainty, and limitations.

We will publish results once measurements are reproducible, with enough context for another team to repeat the comparison.
`,
  },
];
