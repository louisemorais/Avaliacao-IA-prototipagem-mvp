# Cardápio Digital

Aplicação local para uma lanchonete, com catálogo digital, filtro por categoria, seleção de produtos, carrinho com quantidades e observações e envio de pedidos para uma API REST. O catálogo é fictício; não há pagamentos reais.

## Tecnologias

- **Frontend:** React 19, TypeScript, TanStack Start/Router, Vite, Tailwind CSS e Vitest.
- **Backend:** Node.js 18+, JavaScript com ES Modules, Express, CORS, dotenv e testes `node:test`.
- **Integração:** API HTTP local. O backend valida os itens e calcula os preços oficiais e o total do pedido.

## Estrutura

```text
trabalhoIA/
├── frontend/       # Aplicação React
├── backend/        # API Express
├── documentos/     # Especificações e relatórios QA
└── prompts/        # Prompts usados no projeto
```

## Pré-requisitos

- Windows com PowerShell
- Node.js 18 ou superior e npm

## Instalação

Abra um terminal na raiz do projeto e instale as dependências de cada aplicação:

```powershell
npm --prefix .\backend install

npm --prefix .\frontend install
```

O backend usa a porta `3000` por padrão. A configuração local está em `backend/.env`; `backend/.env.example` contém um exemplo. O CORS permite origens HTTP locais (`localhost`, `127.0.0.1` e `::1`) para as portas escolhidas pelo Vite.

## Executar localmente

Execute os comandos abaixo a partir da raiz do projeto. Mantenha **dois terminais abertos**, um para cada aplicação.

**Terminal 1 — backend:**

```powershell
npm --prefix .\backend start
```

A API ficará em `http://localhost:3000`. Verifique se está ativa abrindo `http://localhost:3000/api/health`.

**Terminal 2 — frontend:**

```powershell
npm --prefix .\frontend run dev
```

Abra no navegador o endereço `Local` exibido pelo Vite no terminal. Neste ambiente, ele usa `http://127.0.0.1:8080`. Caso a porta esteja ocupada, use a porta que o Vite indicar.

Para encerrar cada servidor, pressione `Ctrl+C` no terminal correspondente. Se o backend informar que a porta 3000 já está em uso, verifique `http://localhost:3000/api/health`: se responder `status: ok`, a API já está rodando e não é necessário iniciar outra instância. Caso contrário, pare a instância anterior com `Ctrl+C` no terminal em que foi iniciada antes de executar `npm start` novamente.

Opcionalmente, configure `VITE_API_URL` no ambiente do frontend para alterar a URL da API. Sem essa variável, o frontend usa `http://localhost:3000`.

## Testes e comandos úteis

Execute os testes a partir da raiz:

```powershell
npm --prefix .\backend test

npm --prefix .\frontend test
npm --prefix .\frontend run build
npm --prefix .\frontend run lint
```

O frontend também oferece `npm run test:watch` para testes contínuos e `npm run preview` para visualizar localmente um build.

## Endpoints principais

| Método | Endpoint | Uso |
|---|---|---|
| `GET` | `/api/health` | Estado da API |
| `GET` | `/api/products` | Catálogo de produtos |
| `GET` | `/api/products?category=Bebidas` | Filtrar produtos |
| `GET` | `/api/categories` | Categorias |
| `POST` | `/api/orders` | Criar pedido |
| `GET` | `/api/orders/:id` | Consultar pedido |

Os pedidos são mantidos em memória e desaparecem quando o backend é reiniciado. Esta aplicação é para execução local; não está configurada para deploy ou hospedagem.
