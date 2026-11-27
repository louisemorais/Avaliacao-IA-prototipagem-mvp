# Relatório de Execução QA

## Ambiente

- Data: 26/11/2026.
- Node.js: v24.11.0.
- npm: 11.6.1.
- Frontend local: `http://127.0.0.1:8080`.
- Backend local: `http://127.0.0.1:3000`.
- Não houve deploy nem acesso a serviços externos de teste.

## Resultados automatizados

| Componente | Comando | Resultado |
|---|---|---|
| Backend | `npm test` | **18 testes passaram**, 0 falharam. |
| Frontend | `npm test` | **18 testes passaram**, 0 falharam, em 3 arquivos. |
| Frontend | `npm run build` | **Aprovado**; build client, SSR e Nitro concluídos. |
| Frontend | `npm run lint` | **Falhou** com grande volume de violações `prettier/prettier`, principalmente CRLF e estilo/formatação em vários arquivos. |
| Frontend alterado | ESLint pontual com `prettier/prettier` desligado | **Aprovado**, sem outros problemas reportados nos arquivos selecionados. |

O build emitiu avisos sobre `vite-tsconfig-paths` e `inlineDynamicImports`, mas terminou com sucesso. Nenhuma dependência foi instalada nesta execução.

## Evidências da API

- Health: `200`, `status: ok`.
- Catálogo: 6 produtos; 6 IDs únicos; preços positivos.
- Categorias: 3.
- Categoria inexistente: `200` com lista vazia.
- Pedido HTTP de teste: 2 itens, observação preservada, total `56.7`, igual à soma dos subtotais; consulta subsequente retornou o mesmo pedido.
- CORS: preflight local autorizado em porta alternativa; origem externa não autorizada.
- Erros: JSON malformado, rota inexistente, item inválido e erro interno retornaram formato público genérico sem detalhes internos.
- PUT/DELETE em produtos: 404 genérico, sem alteração de dados.

## Evidências do navegador

- Catálogo carregou e filtros exibiram quantidades esperadas (3 hambúrgueres, 2 bebidas, 6 em Todos).
- Seleção de X-Burger permitiu quantidade 2 e observação; carrinho preservou o texto e calculou R$ 49,80.
- Alterar quantidade de 2 para 3 recalculou para R$ 74,70; diminuir voltou a R$ 49,80; remover abriu estado vazio.
- Carrinho vazio não apresentou ação para confirmar.
- Pedido válido foi confirmado e exibiu o resumo de R$ 24,90. UUID e texto técnico da API não apareceram.
- Falha de produto simulada com resposta HTTP 500 e dados sintéticos confidenciais mostrou feedback genérico; marcadores não foram expostos na interface.
- Viewports CSS: 1440, 1366, 768, 390 e 320 px; `scrollWidth` igual a `innerWidth` em todos. O browser tinha `devicePixelRatio=1.25`, compensado ao configurar o viewport.
- Imagens do catálogo estavam carregadas no navegador.

## Não executados / limitações

- Auditoria completa de acessibilidade, leitor de tela, contraste automatizado, tabulação completa e múltiplos navegadores.
- Teste de clique duplicado com concorrência e indisponibilidade física do backend.
- Testes em dispositivos físicos.
- Persistência pós-reinício: pedidos são mantidos em memória por decisão arquitetural existente.

