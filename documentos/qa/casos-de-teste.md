# Casos de Teste — Cardápio Digital

Legenda: **PASSOU**, **FALHOU**, **PARCIAL** ou **NÃO EXECUTADO**. Casos relacionados foram executados por suites automatizadas; o total real de assertions/testes está registrado no relatório de execução.

## Backend

| ID | Caso | Resultado | Evidência |
|---|---|---|---|
| BE-001 | Iniciar API e consultar health | PASSOU | Servidor ativo na porta 3000; `/api/health` retornou `status: ok`. |
| BE-002 | Listar e validar produtos | PASSOU | 6 produtos, IDs únicos, nomes/categorias presentes e preços positivos. |
| BE-003 | Consultar produto existente/inexistente | PASSOU | Produto 1 encontrado; inexistente retorna 404 genérico. |
| BE-004 | Filtrar por categoria e categoria inexistente | PASSOU | Categoria existente filtrou; categoria desconhecida retornou lista vazia com 200. |
| BE-005 | Listar categorias e validar associação | PASSOU | 3 categorias, derivadas do catálogo; sem duplicações observadas. |
| BE-006 | Criar pedido de múltiplos itens com observações | PASSOU | Pedido criado; observação preservada e total 56,70 igual à soma dos subtotais. |
| BE-007 | Ignorar preço manipulado pelo cliente | PASSOU | Teste automatizado confirma preço oficial do catálogo. |
| BE-008 | Pedido vazio, quantidade inválida, produto inexistente e estrutura inválida | PASSOU | Rejeições verificadas; erros não expõem detalhe de validação. |
| BE-009 | JSON malformado | PASSOU | 400 genérico, sem payload ou detalhes do parser na resposta. |
| BE-010 | Consultar pedido existente/inexistente | PASSOU | Pedido criado foi recuperado; ID inexistente retorna 404 genérico. |
| BE-011 | CORS local e externa | PASSOU | Origem loopback local autorizada inclusive porta alternativa; origem externa sem autorização. |
| BE-012 | Respostas de erro e rota inexistente | PASSOU | 404/500 sem caminho, stack ou mensagens internas; cobertura automatizada. |
| BE-013 | Métodos HTTP não suportados em produtos | PASSOU | PUT e DELETE retornam 404 genérico; nenhum dado alterado. |

## Frontend

| ID | Caso | Resultado | Evidência |
|---|---|---|---|
| FE-001 | Abrir página principal e carregar catálogo | PASSOU | Página e seis produtos renderizados no navegador. |
| FE-002 | Filtrar categorias e retornar ao catálogo | PASSOU | Hamburgueres exibiu 3 itens; Bebidas exibiu 2 no teste manual; Todos exibiu 6. |
| FE-003 | Abrir seleção, ajustar quantidade e adicionar observações | PASSOU | Modal do X-Burger; quantidade 2 e observação preservada no carrinho. |
| FE-004 | Atualizar quantidade e total no carrinho | PASSOU | No teste manual, aumentar de 2 para 3 alterou total de R$ 49,80 para R$ 74,70; diminuir restaurou R$ 49,80. |
| FE-005 | Remover item e validar carrinho vazio | PASSOU | Remoção apresentou estado vazio e não exibiu botão de confirmação. |
| FE-006 | Confirmar pedido e mostrar resultado sem identificador técnico | PASSOU | Pedido confirmado; resumo totalizou R$ 24,90; sem UUID ou menção à API na interface. |
| FE-007 | Tratar indisponibilidade/erro de API sem expor detalhes | PASSOU | Resposta simulada com stack/segredo sintético mostrou mensagem genérica e botão de retry; marcadores não apareceram. |
| FE-008 | Estados loading, erro e vazio | PASSOU | Loading observado durante requisição; erro simulado e vazio do carrinho verificados. |
| FE-009 | Responsividade nos cinco alvos | PASSOU | Sem overflow horizontal em 1440, 1366, 768, 390 e 320 CSS px; DPR 1,25 compensado. |
| FE-010 | Testes unitários e roteamento | PASSOU | Vitest: 18 testes aprovados em 3 arquivos. |
| FE-011 | Inspeção completa de acessibilidade e console | PARCIAL | Snapshot acessível e labels/alt dos fluxos verificados; sem auditoria automatizada completa. Os 500 interceptados geraram logs de recurso esperados. |

## Integração

| ID | Caso | Resultado | Evidência |
|---|---|---|---|
| INT-001 | Frontend solicita catálogo e categorias da API | PASSOU | Dados exibidos coincidem com os endpoints locais. |
| INT-002 | Filtro de categoria via API | PASSOU | Requisições de filtro exibiram somente a categoria escolhida. |
| INT-003 | Payload de pedido, cálculo e resposta | PASSOU | Pedido com 2 X-Burgers e 1 bebida retornou total 56,70 e foi consultável por ID. |
| INT-004 | Sucesso/erro sem expor dados internos | PASSOU | Mensagem de sucesso sem UUID; falha HTTP apresenta texto genérico. |
| INT-005 | Clique duplicado e concorrência de envio | NÃO EXECUTADO | Não foi feito teste de corrida automatizado no navegador. |
| INT-006 | Falha de rede real com API desligada | NÃO EXECUTADO | Falha HTTP 500 foi interceptada; indisponibilidade física do backend não foi simulada nesta rodada. |

