# AetherCore | Nota de produto e engenharia

Atualização: 20 de dezembro de 2026.

## Status

Este documento registra contexto de produto, não a aprovação de um candidato de beta. A continuidade da mesma tarefa entre provedores, a compatibilidade, a distribuição, a instalação limpa, a atualização, o rollback e a validação visual continuam dependendo de evidência associada ao SHA e ao recibo de cada rodada. Não use a nota histórica de testes abaixo como status atual.

## Visão

AetherCore reúne interface desktop, runtime em Rust, modelos configuráveis e ferramentas para trabalhar com arquivos em um workspace. Modelos locais podem executar inferência no dispositivo via Ollama; provedores externos são uma escolha de configuração. O caminho de dados depende do modelo, do endpoint e das integrações escolhidas.

## Base construída

- Interface desktop em React/TypeScript e componentes CEF.
- Runtime Rust para coordenação de agentes, ferramentas, permissões e eventos.
- Integração com modelos locais via Ollama e caminhos configuráveis para provedores externos.
- Ferramentas para arquivos e planilhas e etapas de revisão para ações cobertas pelo fluxo.

## Evidência técnica histórica

Uma revisão local em 6 de novembro de 2026 aprovou 198 testes unitários selecionados nas crates `api`, `tools` e `aether-agentic`. Build e lint do frontend também passaram naquele recorte. O registro é datado e limitado; não valida o candidato atual.

## Próximos marcos

1. Consolidar pacote instalável e instalação limpa no Windows.
2. Documentar versões e modelos suportados.
3. Revisar fluxos de dados, credenciais e permissões com apoio especializado.
4. Conduzir pilotos com tarefas definidas e medir qualidade, tempo e custo de atendimento.

Mais informações: [produto](https://exvorn.tech/produto), [arquitetura](https://exvorn.tech/arquitetura), [acesso antecipado](https://exvorn.tech/validacao).
