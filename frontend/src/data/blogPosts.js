import { CURATED_ARCHIVE_POSTS } from "@/data/blogPostsCurated";

const CURRENT_BLOG_POSTS = [
  {
    id: "aethercore-free-core-optional-scale-2026-12",
    title: "Núcleo gratuito, escala opcional: a direção do AetherCore",
    titleEn: "A free core, optional scale: the AetherCore direction",
    excerpt: "Queremos manter o núcleo acessível sem custo para pessoas e organizações, com receita em capacidades adicionais de escala. A fronteira técnica e a licença ainda estão em definição.",
    excerptEn: "We want the core available at no cost to individuals and organizations, with revenue from additional scale capabilities. The technical boundary and license are still being defined.",
    version: "Direção de produto · 2026.12",
    author: { name: "Matheus Peres", avatar: "/founder.jpg" },
    date: "21 de dezembro de 2026 · direção de produto",
    dateEn: "December 21, 2026 · product direction",
    readTime: "4 min read",
    tags: ["Produto", "Acesso", "Organizações"],
    content: `### Acesso sem separar pessoas de organizações

Nossa direção é manter o núcleo do AetherCore disponível gratuitamente para o público e para organizações. O acesso à base não deve depender de uma assinatura organizacional. A estratégia comercial em estudo é cobrar apenas por capacidades organizacionais adicionais, como escala, implantação, administração, suporte e governança; a fronteira funcional, os preços, a licença e os contratos ainda não estão definidos, e não há oferta lançada.

### Onde a receita pode entrar

A receita futura pode vir de capacidades adicionais de escala organizacional, implantação, suporte e governança. Esses módulos e serviços ainda não estão implementados como uma oferta; a fronteira funcional, os preços e os contratos continuam em definição. A base gratuita não deve ser descrita como se o módulo empresarial já existisse.

### O nome da licença importa

Ainda estamos inventariando licenças, avisos e proveniência do código. Se a base vier a ser chamada de open source, a licença terá de permitir uso comercial por organizações nos mesmos termos gerais. Até a revisão dos componentes e direitos, não tratamos o produto integrado como open source nem afirmamos exclusividade sobre o Kernel.

**Atualização em 28 de dezembro de 2026:** a decisão foi tomada — o código próprio será aberto sob Apache-2.0, com o repositório ainda privado enquanto histórico e documentos internos são revisados. Componentes de terceiros seguem as licenças deles, com avisos no pacote; o guarda-chuva Apache-2.0 não substitui essas licenças.

### O que podemos demonstrar agora

O produto foi concebido para reunir um workspace, ferramentas e modelos configuráveis. Dois smokes no Kaggle, em 20 de dezembro de 2026, confirmaram que o histórico ordenado chegou ao segundo modelo nos dois casos. A rubrica sintética de tarefa falhou nas duas execuções; as respostas não foram preservadas, então não atribuímos uma causa. Isso não valida continuidade de ponta a ponta, qualidade geral ou execução de ferramentas. O registro interno sanitizado dessa rodada guarda a versão e os limites da evidência.

### Como queremos comunicar o projeto

Queremos reduzir telemetria quando isso for tecnicamente possível e explicar os caminhos de dados. Inferência local depende de modelo e endpoint locais; isso não prova que o restante do aplicativo nunca use a rede. Não usamos “zero telemetria” como promessa global enquanto a distribuição exata não passar por uma revisão de tráfego reproduzível.
`,
    contentEn: `### Access without separating individuals from organizations

Our direction is to keep the AetherCore core available at no cost to the public and to organizations. Access to the base should not depend on an organizational subscription. The commercial strategy under study would charge only for additional organizational capabilities such as scale, deployment, administration, support, and governance; the functional boundary, pricing, license, and contracts are not defined, and no offer has launched.

### Where revenue may come from

Future revenue may come from additional organizational scale capabilities, deployment, support, and governance. These modules and services are not yet implemented as an offer; the functional boundary, pricing, and contracts are still being defined. The free base should not be described as if the enterprise module already existed.

### The license label matters

We are still inventorying licenses, notices, and code provenance. If the base is to be called open source, its license must allow commercial use by organizations under the same general terms. Until component and rights reviews are complete, we do not describe the integrated product as open source or claim exclusive ownership of the Kernel.

**Update on December 28, 2026:** the decision has been made — our own code will be opened under Apache-2.0, with the repository still private while history and internal documents are reviewed. Third-party components remain under their own licenses, with notices in the package; the Apache-2.0 umbrella does not replace those licenses.

### What we can demonstrate today

The product is designed to bring a workspace, tools, and configurable models together. Two Kaggle smokes on December 20, 2026 confirmed that ordered history reached the second model in both cases. The synthetic task rubric failed in both runs; the responses were not retained, so we do not assign a cause. This does not validate end-to-end continuity, general quality, or tool execution. The sanitized internal record of that run keeps the version and evidence limits.

### How we want to communicate the project

We aim to reduce telemetry where technically possible and explain data paths. Local inference depends on a local model and endpoint; that does not prove the rest of the application never uses the network. We do not use “zero telemetry” as a blanket promise while the exact distribution has not passed a reproducible traffic review.
`,
  },
  {
    id: "aethercore-privacy-boundaries-2026-12",
    title: "IA local e transparência: saiba para onde vai seu pedido",
    titleEn: "Local AI and transparency: know where your prompt goes",
    excerpt: "Com modelo e endpoint locais configurados, a inferência pode ocorrer no dispositivo. Provedores remotos recebem o conteúdo enviado a eles. Nosso objetivo é reduzir telemetria onde possível e publicar evidência antes de fazer uma promessa ampla.",
    excerptEn: "With a local model and endpoint configured, inference may run on-device. Remote providers receive the content sent to them. Our goal is to reduce telemetry where possible and publish evidence before making a blanket promise.",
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
    excerpt: "Dois smokes reais confirmaram o transporte ordenado do histórico para o segundo modelo, mas a tarefa sintética falhou nos dois. Continuidade ponta a ponta ainda está em validação.",
    excerptEn: "Two real smokes confirmed ordered history transport to the second model, but the synthetic task failed in both. End-to-end continuity remains under validation.",
    version: "Nota de engenharia · 2026.12",
    author: { name: "Matheus Peres", avatar: "/founder.jpg" },
    date: "20 de dezembro de 2026 (BRT) · nota de engenharia",
    dateEn: "December 20, 2026 (BRT) · engineering note",
    readTime: "4 min read",
    tags: ["Arquitetura", "Modelos", "Beta"],
    content: `### A pergunta por trás do produto

Quando uma tarefa começa com um modelo e a pessoa escolhe outro depois, o trabalho deveria recomeçar? O AetherCore explora uma experiência em que conversa, arquivos e ferramentas ficam no mesmo workspace, enquanto o provedor de inferência pode ser escolhido conforme a tarefa.

### O princípio de continuidade

O objetivo é manter um workspace como ponto de trabalho e permitir escolher outro modelo conforme a tarefa. Trocar de provedor, por si só, não garante continuidade: precisamos verificar qual histórico chega ao próximo modelo, o que ele recupera e quais ferramentas continuam disponíveis.

### O que os dois smokes realmente validaram

Em 20 de dezembro de 2026 (BRT), dois smokes no Kaggle usaram o Kernel Host com Ollama em CPU, sem acelerador. No primeiro, o par foi \`qwen2.5:0.5b\` → \`smollm2:135m\`; no segundo, \`qwen2.5:0.5b\` → \`smollm2:1.7b-instruct-q4_K_M\`, no candidato \`d426482f\`. O recibo consolidado registra que o histórico chegou ao modelo B na ordem esperada nas duas execuções.

Nos dois casos, porém, B falhou uma rubrica independente que pedia a devolução exata de um marcador sintético de 26 caracteres. O resultado geral de ambas as execuções foi reprovado. O conteúdo das respostas não foi guardado, então não atribuímos uma causa nem inferimos qualidade geral. O registro interno sanitizado guarda os SHAs, modelos, digests, hashes e limites.

Isso comprova transporte de histórico nesses cenários e pares específicos; não comprova conclusão ponta a ponta. Ainda faltam avaliação de qualidade com critérios predefinidos, contexto recuperado, chamadas de ferramenta e diferenças entre provedores. Não prometemos que todo modelo executará todas as ferramentas.

### A fronteira dos dados

Quando um modelo e um endpoint locais estão configurados, a inferência pode ocorrer no dispositivo. Ao escolher um serviço externo, o conteúdo incluído no pedido é enviado ao serviço configurado. Confira o destino antes de usar informações reais; a escolha do modelo não demonstra que o aplicativo inteiro esteja offline.

### A direção de produto e negócio

A direção do AetherCore é oferecer o núcleo sem custo ao público e às organizações. A estratégia comercial em estudo cobraria por capacidades organizacionais adicionais de escala, implantação, administração, suporte e governança; a fronteira funcional, a licença, os preços e os termos ainda não estão definidos, e nenhuma oferta foi lançada.

Manter o workspace enquanto a pessoa troca de modelo é um objetivo central. Tratar novos modelos como plugins também é uma meta de arquitetura, não uma promessa de instalação arbitrária hoje: o runtime atual registra caminhos integrados para endpoints compatíveis com OpenAI e LocalAI; a instalação de provedores de terceiros como plugins ainda precisa ser concluída e validada. Inferência local e redução de telemetria são objetivos de produto, mas a auditoria dos fluxos de rede do aplicativo continua aberta. Por isso, não afirmamos “zero telemetria”.

### Como vamos apresentar resultados

Vamos registrar a versão, os modelos, a tarefa de teste, o que foi preservado e as limitações observadas. O histórico ordenado chegou ao modelo B nos dois smokes; a conclusão da tarefa não passou em nenhum. Até uma execução completa com critérios reproduzíveis, continuidade entre provedores permanece uma meta de produto em validação.`,
    contentEn: `### The question behind the product

When a task starts with one model and someone chooses another later, should the work have to start over? AetherCore explores an experience where conversation, files, and tools stay in one workspace while the inference provider can be selected for the task.

### The continuity principle

The goal is to keep one workspace as the place where work happens while letting people choose another model for the task. Switching providers alone does not guarantee continuity: we need to verify what history reaches the next model, what it can recover, and which tools remain available.

### What the two smokes actually validated

On December 20, 2026 (BRT), two Kaggle smokes used the Kernel Host with Ollama on CPU, without an accelerator. The first pair was \`qwen2.5:0.5b\` → \`smollm2:135m\`; the second was \`qwen2.5:0.5b\` → \`smollm2:1.7b-instruct-q4_K_M\`, on candidate \`d426482f\`. The consolidated receipt records that history reached model B in the expected order in both runs.

In both runs, however, B failed a separate rubric asking it to return an exact 26-character synthetic marker. Both overall runs failed. The response text was not stored, so we do not assign a cause or infer general quality. The sanitized internal record keeps the SHAs, models, digests, hashes, and limits.

This confirms history transport in these specific scenarios and model pairs; it does not prove end-to-end task completion. We still need predefined quality evaluation, recovered-context checks, tool calls, and provider comparisons. We do not claim every model can run every tool.

### The data boundary

When a local model and endpoint are configured, inference may run on the device. When an external service is selected, the content included in the request is sent to that configured service. Check the destination before using real information; choosing a model does not show that the entire application is offline.

### Product and business direction

AetherCore's direction is to make the core available at no cost to the public and to organizations. The commercial strategy under study would charge for additional organizational scale, deployment, administration, support, and governance capabilities; the functional boundary, license, pricing, and terms remain undefined, and no offer has launched.

Keeping the workspace intact while someone switches models is a central goal. Treating new models as plugins is also an architectural goal, not a promise that arbitrary providers can be installed today: the current runtime has built-in paths for OpenAI-compatible endpoints and LocalAI; installing third-party providers as plugins still needs to be implemented and validated. Local inference and reduced telemetry are product goals, while the application's network-flow audit remains open. We therefore do not claim “zero telemetry.”

### How we will report results

We will record the version, models, test task, what carried over, and observed limitations. Ordered history reached model B in both smokes; task completion failed in both. Until a full run passes with reproducible criteria, provider continuity remains a product goal under validation.`,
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

export const BLOG_POSTS = [...CURRENT_BLOG_POSTS, ...CURATED_ARCHIVE_POSTS];
