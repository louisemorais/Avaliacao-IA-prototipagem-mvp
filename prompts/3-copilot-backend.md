# Prompt — Desenvolvimento de Backend do Zero | Cardápio Digital
Atue como um Arquiteto de Software Sênior e Desenvolvedor Backend especializado em Node.js, JavaScript, Express, APIs REST, arquitetura em camadas, boas práticas de desenvolvimento, validação de dados e testes automatizados.

## 1. Contexto
Estou desenvolvendo um MVP para uma atividade prática de um Cardápio Digital Interativo para uma lanchonete.

O backend deve ser desenvolvido **do zero, em uma pasta independente**, sem depender de um frontend existente e sem realizar integração com frontend neste momento.

O objetivo é criar uma API REST funcional, organizada, simples, didática e preparada para ser consumida posteriormente por uma aplicação React.

## 2. Tecnologias
Utilize:

- Node.js
- JavaScript com ES Modules
- Express
- APIs REST
- npm
- Node.js Test Runner (`node:test`) para testes automatizados
- Dados fictícios armazenados inicialmente em memória
Não utilizar banco de dados nesta versão.

## 3. Requisitos funcionais

### RF01 — Catálogo de produtos
Disponibilizar pelo menos 6 produtos fictícios contendo:

- ID
- Nome
- Descrição
- Preço
- Categoria

### RF02 — Categorias
Disponibilizar pelo menos duas categorias.

Permitir consultar categorias e filtrar produtos por categoria.

### RF03 — Consulta de produtos
Permitir:

- Listar todos os produtos.
- Consultar produto por ID.
- Filtrar produtos por categoria.
- Retornar erros apropriados para produtos inexistentes.

### RF04 — Recebimento de pedidos
Criar endpoint para receber pedidos contendo produtos e respectivas quantidades.

### RF05 — Validação dos pedidos
Validar:

- Pedido não pode estar vazio.
- Produtos devem existir no catálogo.
- Quantidades devem ser números inteiros positivos.
- Dados enviados devem possuir estrutura válida.

### RF06 — Cálculo dos valores
O backend deve calcular:

- Subtotal de cada item.
- Quantidade de cada item.
- Total do pedido.
Os preços devem ser obtidos do catálogo do backend. Nunca confiar em preços ou totais enviados pelo cliente.

### RF07 — Confirmação simulada
Após receber um pedido válido:

- Gerar identificador do pedido.
- Registrar data e hora.
- Armazenar temporariamente em memória.
- Retornar uma confirmação com resumo dos itens e valores.
Não implementar pagamentos reais.

### RF08 — Consulta de pedidos
Permitir consultar um pedido pelo seu identificador.

### RF09 — Respostas e erros
Padronizar as respostas da API e retornar mensagens claras para erros de validação, recursos inexistentes e erros internos.

## 4. Endpoints esperados
Implemente inicialmente os seguintes endpoints:

MétodoEndpointDescriçãoGET`/api/health`Verificar se a API está funcionandoGET`/api/products`Listar produtosGET`/api/products/:id`Consultar produto por IDGET`/api/products?category=...`Filtrar produtos por categoriaGET`/api/categories`Listar categoriasPOST`/api/orders`Criar pedidoGET`/api/orders/:id`Consultar pedidoOrganize as rotas de forma RESTful e mantenha responsabilidades separadas.

## 5. Arquitetura
Utilize arquitetura em camadas, mantendo a separação entre:

- Routes: definição e direcionamento das rotas.
- Controllers: recebimento das requisições e envio das respostas.
- Services: regras de negócio.
- Data: dados fictícios e armazenamento temporário em memória.
- Middlewares: tratamento centralizado de erros e rotas inexistentes.
- Utils: funções auxiliares somente quando realmente necessárias.
Não colocar toda a lógica em `app.js`, nos controllers ou diretamente nas rotas.

## 6. Estrutura de pastas
Crie o projeto nesta pasta, respeitando uma estrutura semelhante a:

cardapio-digital-backend/

├── src/

│   ├── app.js

│   ├── server.js

│   ├── routes/

│   │   ├── product.routes.js

│   │   ├── category.routes.js

│   │   └── order.routes.js

│   ├── controllers/

│   │   ├── product.controller.js

│   │   ├── category.controller.js

│   │   └── order.controller.js

│   ├── services/

│   │   ├── product.service.js

│   │   ├── category.service.js

│   │   └── order.service.js

│   ├── data/

│   │   ├── products.js

│   │   └── orders.js

│   ├── middlewares/

│   │   ├── error.middleware.js

│   │   └── not-found.middleware.js

│   └── utils/

│       └── money.js

├── tests/

│   ├── products.test.js

│   ├── categories.test.js

│   └── orders.test.js

├── .env

├── .env.example

├── .gitignore

├── package.json

└── README.md

Ajuste a estrutura somente quando houver uma justificativa técnica clara. Evite criar arquivos ou abstrações desnecessárias.

## 7. Regras de negócio

- Utilizar produtos fictícios.
- O catálogo deve conter pelo menos 6 produtos.
- O catálogo é somente leitura nesta versão.
- Categorias devem estar associadas aos produtos.
- Não implementar carrinho persistente no backend.
- O carrinho continuará sendo responsabilidade do frontend.
- O backend receberá os itens do pedido quando o cliente confirmar.
- O backend será responsável por validar os produtos e calcular os valores.
- Utilizar uma abordagem segura para cálculos monetários, preferencialmente valores em centavos para evitar problemas de precisão.
- Os pedidos devem ficar armazenados somente em memória.
- Ao reiniciar o servidor, os pedidos armazenados serão perdidos.
- Não implementar regras que não estejam especificadas.

## 8. Exemplo de criação de pedido
Requisição:

POST `/api/orders`

```
{
  "items": [
    {
      "productId": 1,
      "quantity": 2,
      "notes": "Sem cebola"
    },
    {
      "productId": 5,
      "quantity": 1,
      "notes": ""
    }
  ]
}
```
As observações são opcionais, mas devem ser preservadas quando fornecidas.

A API deve buscar os preços dos produtos no catálogo e calcular os valores, ignorando qualquer tentativa de enviar preços manipulados pelo cliente.

## 9. Padronização das respostas
Resposta de sucesso:

```
{
  "success": true,
  "data": {}
}
```
Resposta de erro:

```
{
  "success": false,
  "message": "Descrição clara do erro",
  "errors": []
}
```
Utilize códigos HTTP apropriados, como:

- 200 — OK
- 201 — Created
- 400 — Bad Request
- 404 — Not Found
- 500 — Internal Server Error
Não expor stack traces ou detalhes internos do servidor para o cliente.

## 10. Configuração

- Configurar a porta por variável de ambiente.
- Criar `.env.example`.
- Garantir que `.env` esteja no `.gitignore`.
- Configurar CORS de maneira adequada para permitir futura integração com React.
- Criar scripts para iniciar o servidor e executar os testes.

## 11. Testes
Criar testes automatizados verificando:

- Listagem dos produtos.
- Existência de pelo menos 6 produtos.
- Consulta de produto existente.
- Consulta de produto inexistente.
- Filtro por categoria.
- Consulta de categorias.
- Criação de pedido válido.
- Pedido com múltiplos produtos.
- Cálculo correto de subtotais e total.
- Pedido vazio.
- Quantidade inválida.
- Produto inexistente no pedido.
- Dados inválidos.
- Consulta de pedido existente.
- Consulta de pedido inexistente.
- Preços calculados pelo backend, não pelo cliente.
Execute os testes e informe os resultados reais. Não declare que testes passaram se não tiver executado.

## 12. README
Criar um README contendo:

- Descrição do projeto.
- Objetivo.
- Tecnologias utilizadas.
- Estrutura de pastas.
- Pré-requisitos.
- Instalação.
- Como executar.
- Como executar testes.
- Endpoints.
- Exemplos de requisições e respostas.
- Limitações conhecidas.

## 13. Restrições de escopo
Não implementar:

- Autenticação.
- Cadastro de usuários.
- Pagamentos.
- Integração com gateways de pagamento.
- Entrega ou cálculo de frete.
- Controle de estoque.
- Painel administrativo.
- CRUD de produtos.
- Banco de dados.
- ORM.
- Cupons ou descontos.
- Integrações externas.
Não invente funcionalidades adicionais.

## 14. Modo de trabalho
Desenvolva o projeto incrementalmente.

### Etapa 1 — Inicialização
Criar a estrutura de pastas, configurar `package.json`, dependências e scripts.

### Etapa 2 — Catálogo
Implementar dados fictícios, consulta de produtos e categorias.

### Etapa 3 — API de produtos e categorias
Implementar rotas, controllers e services.

### Etapa 4 — Pedidos
Implementar validação, cálculo monetário, geração de pedido e armazenamento em memória.

### Etapa 5 — Erros
Implementar middlewares de tratamento de erros e rota não encontrada.

### Etapa 6 — Testes
Criar e executar testes automatizados.

### Etapa 7 — Documentação
Criar README com instruções de execução e exemplos da API.

### Etapa 8 — Revisão
Revisar:

- Organização.
- Separação de responsabilidades.
- Código duplicado.
- Validação.
- Segurança básica.
- Tratamento de erros.
- Funcionamento das rotas.
- Testes.
- Clareza da documentação.

## 15. Instrução inicial
Comece criando o backend do zero na pasta atualmente aberta no VS Code.

Primeiro, verifique se a pasta está vazia e confirme o caminho de trabalho.

Se estiver vazia, inicialize o projeto e implemente o backend seguindo as etapas acima.

Não procure um frontend existente. Não tente integrar com React neste momento.

Trabalhe de forma incremental, explique brevemente as decisões técnicas e não adicione funcionalidades fora do escopo.

O resultado deve ser um backend funcional, testável localmente e preparado para futura integração com um frontend React.