# Resumo Final de QA — Cardápio Digital

## Resumo executivo

Os fluxos principais do MVP foram validados localmente. As suites automatizadas do backend e frontend passaram, o build foi concluído e testes manuais no navegador confirmaram catálogo, filtros, carrinho, observações, valores e confirmação. A interface não expôs detalhes internos no cenário de erro simulado.

## Resultados

| Área | Total executado | Aprovados | Reprovados | Bloqueados | Não executados |
|---|---:|---:|---:|---:|---:|
| Backend automatizado | 18 | 18 | 0 | 0 | 0 |
| Frontend automatizado | 18 | 18 | 0 | 0 | 0 |
| Integração/API — fluxos manuais listados | 4 | 4 | 0 | 0 | 2 |
| Responsividade manual | 5 larguras | 5 | 0 | 0 | 0 |

O lint geral do frontend falhou por formatação (`prettier/prettier`); o build passou. O detalhe está em `relatorio-execucao.md`.

## Bugs encontrados

- Nenhum defeito funcional crítico, alto ou médio reproduzido.
- Um achado de baixa severidade: lint geral reprovado por inconsistências de formatação. Ver `bugs-encontrados.md`.

## Testes aprovados

- 18 testes do backend e 18 do frontend.
- Build de produção do frontend.
- API health, produtos, categorias, filtros, criação/consulta de pedidos, cálculos, CORS e respostas seguras de erro.
- Fluxo de seleção, carrinho, notas, quantidades, remoção, pedido vazio e confirmação.
- Viewports CSS de 1440, 1366, 768, 390 e 320 px sem overflow horizontal.

## Testes não executados

- Corrida de cliques simultâneos para pedido duplicado.
- Queda física do backend durante uma requisição; houve simulação de erro HTTP 500.
- Auditoria completa de acessibilidade, leitores de tela, vários navegadores e dispositivos físicos.

## Riscos remanescentes

- Pedidos são armazenados em memória e desaparecem ao reiniciar o backend.
- Lint global permanece vermelho até uma decisão e normalização de formatação.
- A acessibilidade foi verificada apenas de forma básica.

## Recomendação QA

**APROVADO COM RESSALVAS.** Evidências automatizadas e manuais confirmam os requisitos principais do MVP. Recomenda-se tratar a formatação do lint e completar uma auditoria de acessibilidade antes de considerar a qualidade sem ressalvas.
