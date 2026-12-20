export const BLOG_POSTS = [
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

### O que ainda precisa ser validado

O candidato de beta ainda precisa passar pelos gates de typecheck, testes do workspace, instalação e distribuição no Windows e pelos testes de continuidade entre modelos. Os resultados serão vinculados a um SHA e ao escopo exato de cada execução.`,
    contentEn: `### A dated record

On November 6, 2026, we recorded a focused validation round. This post does not link those results to a publicly verifiable SHA and logs, so we do not present them as evidence for the current version.

### What still needs validation

The beta candidate still needs to pass typechecks, workspace tests, Windows installation and distribution, and model-continuity tests. Results will be tied to a SHA and the exact scope of each run.`,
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
