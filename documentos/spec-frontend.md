Desenvolvimento de MVP — Cardápio Digital Interativo

Atue como um analista de requisitos, especialista em UX/UI e analise esta especificação a seguir, gere um prompt apenas para o frontEnd com o intuito de criar um MVP funcional de uma aplicação web chamada Lanchonete.

1. CONTEXTO

Uma lanchonete deseja modernizar seu atendimento disponibilizando um cardápio digital interativo.

Atualmente, os clientes precisam consultar os produtos diretamente com os atendentes. A empresa deseja uma aplicação web que permita visualizar os produtos disponíveis, selecionar itens e montar um pedido.

O público-alvo são os clientes desta lanchonete.

2. FUNCIONALIDADES

O MVP deverá possuir as seguintes funcionalidades:

**RF01. Catálogo de produtos**

A aplicação deverá apresentar pelo menos seis produtos fictícios, contendo nome, preço, descrição e categoria.

**RF02. Categorias**

Os produtos deverão estar organizados em pelo menos duas categorias, com possibilidade de filtragem.

**RF03. Carrinho de compras**

O usuário deverá conseguir adicionar produtos ao carrinho.

**RF04. Controle de quantidades**

O usuário deverá conseguir aumentar ou diminuir a quantidade dos produtos selecionados e remover itens do carrinho.

**RF05. Cálculo automático**

A aplicação deverá calcular corretamente os subtotais e o valor total do pedido, considerando preços e quantidades.

**RF06. Finalização simulada**

O usuário deverá conseguir confirmar o pedido e visualizar uma mensagem de confirmação contendo o resumo dos itens selecionados. Não será necessário implementar pagamentos reais.

**RF07. Interface responsiva**

A aplicação deverá funcionar adequadamente em computadores e dispositivos móveis.

**RF08. Validação**

O sistema deverá impedir a confirmação de pedidos vazios e apresentar mensagens compreensíveis ao usuário.

Cada funcionalidade deve apresentar comportamento real e coerente, não apenas elementos visuais.

3. TELAS DO SISTEMA

Desenvolva as seguintes telas:

LandingPage com:
Tela principal com Navbar
Cards com nome do produto, preços e descrição do produto.
modal com textArea para escrever observações e selecionar a quantidades do produto.
carrinho para remover e adicionar produto e ver quanto cada produto custa e o total de preço.
modal com confirmação de pedido

Descreva e implemente a navegação entre elas.

4. DESIGN E INTERFACE

Crie uma interface moderna, intuitiva e profissional.

Diretrizes:

Layout limpo e organizado.
Hierarquia visual bem definida.
Componentes reutilizáveis.
Design responsivo para desktop e dispositivos móveis.
Botões, formulários e menus com estados visuais adequados.
Mensagens claras de sucesso, erro e carregamento.

Identidade visual:

Cores principais: cores quentes que remetam a fome utilizando teoria das cores, como por exemplo: vermelho ou amarelo.
Estilo: MODERNO e MINIMALISTA.

5. REGRAS DE FUNCIONAMENTO

Todos os botões devem executar suas respectivas ações.
Formulários devem possuir validação.
Exibir mensagens de erro quando necessário.
Não permitir operações inválidas.
Manter consistência entre as telas.
Implementar os fluxos completos das funcionalidades solicitadas.

6. TECNOLOGIAS E INTEGRAÇÕES

Utilize as tecnologias compatíveis com o ambiente Lovable.

Não simule funcionalidades que deveriam estar conectadas ao banco de dados.

7. RESTRIÇÕES

Desenvolver somente o escopo definido para o MVP.
Não adicionar funcionalidades não solicitadas.
Não inventar regras de negócio.
Priorizar simplicidade, organização e manutenção.
Não comprometer funcionalidades já implementadas ao realizar alterações.
A aplicação deverá utilizar produtos e informações fictícias. Não é necessário implementar autenticação, pagamento real, entrega, gerenciamento de estoque ou painel administrativo.

8. ENTREGA

Entregue uma aplicação funcional, responsiva e navegável.

Antes de implementar, analise os requisitos e identifique possíveis dúvidas.

Se alguma informação essencial estiver faltando, pergunte antes de tomar decisões que alterem o funcionamento do produto.
