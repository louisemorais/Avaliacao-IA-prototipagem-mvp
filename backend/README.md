# Cardápio Digital — Backend

API REST independente para o MVP de um cardápio digital de lanchonete. O catálogo é fictício e somente para leitura; pedidos válidos são calculados pelo servidor e mantidos temporariamente em memória.

## Objetivo

Disponibilizar produtos e categorias e permitir a criação e consulta de pedidos, sem frontend, banco de dados ou pagamentos.

## Tecnologias

- Node.js (18 ou superior) e JavaScript com ES Modules
- Express, CORS e dotenv
- Testes com `node:test`

## Estrutura

```text
src/
  app.js
  server.js
  controllers/
  data/
  middlewares/
  routes/
  services/
  utils/
tests/
```

Routes direcionam requisições para controllers; services concentram regras do catálogo e pedidos; data mantém o catálogo e os pedidos em memória.

## Pré-requisitos e instalação

Instale Node.js 18 ou superior e npm. Na pasta do projeto, execute:

```bash
npm install
```

Configure a porta em `.env` (veja `.env.example`). O padrão é `3000`.

## Executar

```bash
npm start
```

A API ficará disponível em `http://localhost:3000`. CORS permite as origens locais configuradas em `CORS_ORIGIN` e origens HTTP de desenvolvimento em `localhost`, `127.0.0.1` ou `::1`, inclusive quando o Vite escolhe uma porta alternativa. Origens externas não são autorizadas por padrão.

## Testes

```bash
npm test
```

## Endpoints

Todas as respostas usam `{ "success": true, "data": ... }` em caso de sucesso. Erros usam `{ "success": false, "message": "...", "errors": [] }` com mensagens genéricas; detalhes internos e de validação não são enviados ao cliente.

| Método | Endpoint | Descrição |
|---|---|---|
| GET | `/api/health` | Estado da API |
| GET | `/api/products` | Lista produtos |
| GET | `/api/products?category=Bebidas` | Filtra produtos por categoria |
| GET | `/api/products/:id` | Consulta produto por ID |
| GET | `/api/categories` | Lista categorias |
| POST | `/api/orders` | Valida e cria pedido |
| GET | `/api/orders/:id` | Consulta pedido criado |

### Exemplos

Listar produtos:

```bash
curl http://localhost:3000/api/products
```

Criar pedido:

```bash
curl -X POST http://localhost:3000/api/orders \
  -H "Content-Type: application/json" \
  -d '{"items":[{"productId":1,"quantity":2,"notes":"Sem cebola"},{"productId":5,"quantity":1}]}'
```

Exemplo de confirmação:

```json
{
  "success": true,
  "data": {
    "id": "identificador-gerado",
    "createdAt": "2026-11-27T00:00:00.000Z",
    "items": [
      {
        "productId": 1,
        "name": "X-Burger",
        "quantity": 2,
        "unitPrice": 24.9,
        "subtotal": 49.8,
        "notes": "Sem cebola"
      }
    ],
    "total": 49.8
  }
}
```

O preço unitário e os subtotais são derivados do catálogo do servidor; preços enviados pelo cliente não são utilizados.

## Limitações conhecidas

- Pedidos são armazenados somente em memória e desaparecem ao reiniciar o servidor.
- O catálogo é fictício e não pode ser alterado pela API.
- Não há autenticação, pagamentos, frete, estoque ou banco de dados.
