# Plano de Testes — Cardápio Digital

## Identificação

- Execução: 26/11/2026, aproximadamente 21:41–21:47 (horário local).
- Ambiente: Windows, Node.js v24.11.0, npm 11.6.1.
- Frontend: `frontend/`, Vite/TanStack Start, Vitest.
- Backend: `backend/`, Express, Node.js Test Runner.
- URL local observada: frontend `http://127.0.0.1:8080`; API `http://127.0.0.1:3000`.
- Dados: catálogo fictício e pedidos em memória.
- Documento de referência: `documentos/spec-testes.md`, preservado.

## Objetivo e escopo

Validar o funcionamento local do frontend e da API, a integração HTTP, regras do catálogo e pedidos, respostas de erro sem detalhes internos, interação principal do carrinho, responsividade e verificações básicas de qualidade.

Incluídos:

- Inicialização e health check.
- Produtos, categorias e filtro.
- Validação de pedido, observações, preços, subtotais e total.
- Consulta de pedido após criação.
- CORS para origem local e rejeição de origem externa.
- Sanitização de erros.
- Fluxo de catálogo, seleção, carrinho e confirmação no navegador.
- Layout nos alvos de viewport 1440, 1366, 768, 390 e 320 CSS px.
- Testes automatizados, build e lint disponíveis.

## Itens fora do escopo / limitações

- Testes em produção, cloud, deploy, carga ou ataques.
- Persistência após reiniciar o backend: o projeto usa armazenamento em memória.
- Auditoria completa de acessibilidade, contraste com medição automatizada e compatibilidade com leitores de tela.
- Testes em dispositivos físicos e navegadores diferentes.
- Cobertura de todas as permutações de pedidos e de todos os estados de falha.

## Estratégia e ferramentas

- `npm test` no backend e no frontend.
- `npm run build` no frontend.
- `npm run lint` e lint pontual sem a regra de formatação para distinguir erros de código de CRLF/estilo.
- Requisições locais HTTP para health, catálogo, categorias, filtro, pedidos e CORS.
- Navegador integrado com Playwright para interação, falha simulada de API e viewports. O navegador tem `devicePixelRatio=1.25`; para testar o viewport CSS alvo, o tamanho solicitado ao browser foi ajustado por esse fator e conferido via `window.innerWidth`.

## Pré-condições e dados de teste

- API e frontend iniciados localmente.
- Catálogo esperado com pelo menos seis produtos.
- Pedidos de teste com produtos 1 e 5, quantidades inteiras e observações fictícias.
- Falha simulada do endpoint de produtos com marcadores sintéticos de segredo; nenhum dado real foi usado.

## Critérios

- **Aprovado:** comportamento observado corresponde ao esperado e há evidência executada.
- **Reprovado:** comportamento divergente reproduzido.
- **Não executado:** não houve evidência suficiente, mesmo que o código pareça correto.
- A aplicação só pode receber recomendação final sem ressalvas quando os fluxos principais, qualidade estática e verificações relevantes estiverem aprovados.

