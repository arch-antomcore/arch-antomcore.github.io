# AetherCore | Nota de produto e engenharia

Atualização: 28 de dezembro de 2026.

## Demonstração na página inicial

A galeria reúne cinco capturas de tela do AetherCore e do Quintessence. A sequência de vendas em planilha é ilustrativa. A página não abre arquivos, não executa um modelo nem valida uma versão específica do aplicativo.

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

As notas de engenharia do blog registram marcos datados e limitados ao escopo de cada publicação; nenhum número histórico valida o candidato atual. O código próprio será aberto sob Apache-2.0, com o repositório ainda privado enquanto histórico e documentos internos são revisados; componentes de terceiros seguem as licenças deles, com avisos no pacote.

## Próximos marcos

1. Consolidar pacote instalável e instalação limpa no Windows.
2. Documentar versões e modelos suportados.
3. Revisar fluxos de dados, credenciais e permissões com apoio especializado.
4. Conduzir pilotos com tarefas definidas e medir qualidade, tempo e custo de atendimento.

Mais informações: [produto](https://exvorn.tech/produto), [arquitetura](https://exvorn.tech/arquitetura), [beta público](https://exvorn.tech/validacao).
