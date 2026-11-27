# Desenvolvimento de MVP — Lanchonete | Cardápio Digital Interativo

Atue como um especialista em UX/UI Design, Product Design e desenvolvimento Frontend com React.

Quero que você desenvolva um MVP funcional de uma aplicação web chamada **Lanchonete**, destinada a clientes de uma lanchonete fictícia.

Antes de implementar, analise os requisitos, identifique possíveis ambiguidades e siga as decisões e regras estabelecidas neste documento. Não adicione funcionalidades fora do escopo. Como as informações essenciais para este MVP estão definidas, pode prosseguir com a implementação utilizando os dados fictícios e comportamentos descritos.

---

# 1. OBJETIVO DO PRODUTO

Criar uma aplicação web de cardápio digital interativo que modernize a consulta e seleção de produtos de uma lanchonete.

Atualmente, os clientes precisam consultar os produtos diretamente com os atendentes. A aplicação permitirá que o próprio cliente:

- Visualize o cardápio.
- Consulte preços e descrições.
- Filtre produtos por categoria.
- Selecione produtos.
- Escolha quantidades.
- Adicione observações aos produtos.
- Monte e revise o carrinho.
- Remova ou altere itens.
- Confira os valores.
- Confirme um pedido de forma simulada.
- Visualize o resumo do pedido confirmado.

O público-alvo são clientes da lanchonete.

O foco é proporcionar uma experiência simples, intuitiva, rápida e agradável.

---

# 2. TECNOLOGIAS E ESCOPO TÉCNICO

Utilize as tecnologias compatíveis com o ambiente Lovable.

Preferencialmente:

- React.
- TypeScript, caso seja o padrão do ambiente.
- Componentes reutilizáveis.
- Tailwind CSS ou solução de estilização já adotada pelo projeto.
- Lucide Icons ou biblioteca de ícones já disponível.
- React state/hooks para gerenciamento do estado da interface.

Não introduza dependências desnecessárias.

Não crie backend.

Não crie banco de dados.

Não utilize Supabase.

Não implemente autenticação.

Não utilize APIs externas.

Não implemente pagamento real.

Não implemente delivery.

Não implemente gerenciamento de estoque.

Não implemente painel administrativo.

Não implemente funcionalidades fora dos requisitos.

Utilize somente dados fictícios e mocks locais claramente identificados.

Os dados devem estar organizados em uma estrutura centralizada, não espalhados pelos componentes.

---

# 3. IDENTIDADE VISUAL E UX/UI

Crie uma identidade visual para a marca fictícia "Lanchonete".

## Estilo

- Moderno.
- Minimalista.
- Acolhedor.
- Profissional.
- Apelo gastronômico.
- Interface limpa.
- Hierarquia visual clara.
- Poucos elementos decorativos.
- Foco nos produtos e na facilidade de realizar o pedido.

## Paleta de cores

Utilize uma paleta quente que remeta a alimentos, apetite e acolhimento.

Sugestão:

- Vermelho tomate ou vermelho queimado para ações principais.
- Amarelo mostarda ou dourado para destaques.
- Tons creme ou off-white para fundos.
- Marrom escuro ou grafite para textos.
- Verde discreto para mensagens de sucesso.
- Cinza neutro para elementos secundários.

Evite utilizar vermelho e amarelo em excesso simultaneamente. Mantenha contraste, equilíbrio e legibilidade.

## Direção visual

- Cards com bordas suaves.
- Espaçamentos consistentes.
- Cantos arredondados moderados.
- Sombras discretas.
- Botões claros e bem identificados.
- Tipografia moderna e legível.
- Imagens de produtos com boa apresentação.
- Ícones simples e consistentes.
- Animações discretas e rápidas, quando contribuírem para a experiência.

Não crie uma interface excessivamente carregada.

Não utilize visual genérico de dashboard administrativo.

O design deve parecer uma aplicação real de uma lanchonete, não uma página de administração.

---

# 4. ESTRUTURA DA APLICAÇÃO

Desenvolva uma Single Page Application com uma página principal chamada LandingPage.

A navegação deverá ser simples e não deverá criar páginas desnecessárias.

## LandingPage

A página principal deverá conter:

### 4.1 Navbar

Criar uma navbar contendo:

- Logo ou ícone representando a lanchonete.
- Nome "Lanchonete".
- Navegação para o cardápio.
- Botão ou ícone do carrinho.
- Indicador da quantidade total de itens no carrinho.
- Acesso ao carrinho.

No mobile, a navbar deverá ser adaptada para uma navegação compacta e confortável.

A navegação deverá funcionar.

O botão do cardápio deverá direcionar ou rolar para a seção de produtos.

O botão do carrinho deverá abrir o carrinho.

Não criar links que não tenham funcionalidade.

---

### 4.2 Hero Section

Criar uma seção inicial de apresentação da lanchonete contendo:

- Título atrativo.
- Texto curto apresentando o cardápio.
- Botão "Ver cardápio".
- Elementos visuais gastronômicos.
- Layout moderno e acolhedor.

O botão deverá levar o usuário até a seção do catálogo.

Não incluir informações comerciais inventadas, como endereço, horário de funcionamento, telefone, promoções reais ou avaliações de clientes.

---

### 4.3 Catálogo de produtos

Criar uma seção de cardápio contendo:

- Título "Nosso Cardápio".
- Texto curto de apoio.
- Filtros de categorias.
- Cards dos produtos.
- Nome.
- Descrição.
- Preço.
- Categoria.
- Imagem ilustrativa.
- Botão para selecionar/adicionar o produto.

Os cards deverão ser visualmente consistentes.

Os produtos deverão ser organizados em grid responsivo.

O botão de adicionar deverá abrir o modal de seleção do produto, permitindo definir quantidade e observações antes de adicioná-lo ao carrinho.

---

# 5. PRODUTOS FICTÍCIOS

Utilize os seguintes produtos:

## Categoria: Hambúrgueres

### 1. X-Burger

Preço: R$ 22,90

Descrição: Hambúrguer artesanal, queijo, molho especial e pão macio.

### 2. X-Bacon

Preço: R$ 28,90

Descrição: Hambúrguer artesanal, bacon crocante, queijo e molho da casa.

### 3. X-Duplo

Preço: R$ 32,90

Descrição: Dois hambúrgueres, queijo derretido e molho especial.

### 4. Chicken Burger

Preço: R$ 25,90

Descrição: Frango empanado crocante, alface e maionese.

## Categoria: Acompanhamentos

### 5. Batata Frita

Preço: R$ 12,00

Descrição: Porção de batatas fritas crocantes.

### 6. Onion Rings

Preço: R$ 15,00

Descrição: Anéis de cebola empanados e crocantes.

## Categoria: Bebidas

### 7. Refrigerante Cola

Preço: R$ 7,00

Descrição: Refrigerante sabor cola, lata de 350 ml.

### 8. Refrigerante Laranja

Preço: R$ 7,00

Descrição: Refrigerante sabor laranja, lata de 350 ml.

Todos os produtos, descrições, categorias e preços são fictícios.

Não invente outros produtos.

---

# 6. FILTRO DE CATEGORIAS

Criar filtros:

- Todos.
- Hambúrgueres.
- Acompanhamentos.
- Bebidas.

Comportamento:

- "Todos" deve exibir todos os produtos.
- Ao selecionar uma categoria, exibir somente os produtos daquela categoria.
- O filtro selecionado deverá possuir estado visual ativo.
- A filtragem deverá funcionar sem recarregar a página.
- O usuário deverá conseguir retornar a "Todos".

Não criar filtros de busca, ordenação, preço ou outros filtros não solicitados.

---

# 7. MODAL DE SELEÇÃO DO PRODUTO

Ao clicar em um produto no card ou em seu botão de adicionar, abrir um modal de seleção.

O modal deverá apresentar:

- Imagem do produto.
- Nome.
- Descrição.
- Preço unitário.
- Controle de quantidade.
- TextArea para observações.
- Botão para adicionar ao carrinho.
- Botão para cancelar ou fechar.

## Controle de quantidade

- Quantidade inicial igual a 1.
- Botão para aumentar quantidade.
- Botão para diminuir quantidade.
- Não permitir quantidade inferior a 1 durante a seleção do produto.
- Exibir a quantidade de forma clara.

## Observações

O campo deverá ser opcional.

Exemplo de placeholder:

"Ex.: sem cebola, molho à parte..."

Não exigir preenchimento.

## Adicionar ao carrinho

Ao clicar em "Adicionar ao carrinho":

- Validar a quantidade.
- Adicionar o produto selecionado ao carrinho.
- Incluir quantidade.
- Incluir observações.
- Fechar o modal.
- Atualizar o indicador de itens no carrinho.
- Exibir feedback visual de sucesso.
- Atualizar os valores do carrinho.

Se o mesmo produto for adicionado com observações diferentes, deverá ser tratado como um item separado no carrinho.

Se o mesmo produto for adicionado novamente com a mesma observação, poderá ser agrupado no item existente, somando as quantidades.

Não permitir que o botão funcione sem uma seleção válida.

---

# 8. CARRINHO DE COMPRAS

O carrinho deverá ser acessível pela Navbar.

## Desktop

Utilizar drawer ou painel lateral, preferencialmente com abertura pela lateral direita.

## Mobile

Adaptar para drawer de largura adequada ou painel que ocupe a tela de maneira confortável, sem prejudicar a navegação.

## Carrinho vazio

Quando não houver itens:

- Mostrar uma mensagem clara.
- Exibir uma ilustração ou ícone discreto.
- Mostrar texto como "Seu carrinho está vazio".
- Permitir fechar o carrinho e retornar ao cardápio.

Não permitir finalizar um carrinho vazio.

## Carrinho preenchido

Cada item deverá apresentar:

- Nome do produto.
- Preço unitário.
- Quantidade.
- Subtotal.
- Observações, quando existirem.
- Botão para aumentar quantidade.
- Botão para diminuir quantidade.
- Botão para remover o item.

## Controle de quantidade

- Aumentar quantidade.
- Diminuir quantidade.
- Não permitir quantidade negativa.
- Se a quantidade for reduzida a zero, remover o item.
- Permitir remover o item diretamente.

## Cálculo dos valores

O frontend deverá calcular:

Subtotal do item:

preço unitário × quantidade

Total do pedido:

soma dos subtotais de todos os itens.

Utilize uma estratégia de cálculo monetário consistente para evitar problemas comuns com números decimais em JavaScript.

Os preços deverão ser formatados em reais, por exemplo:

R$ 22,90

O total deverá atualizar automaticamente ao:

- Adicionar produto.
- Aumentar quantidade.
- Diminuir quantidade.
- Remover produto.

Não adicionar taxa de entrega.

Não adicionar descontos.

Não adicionar taxas.

Não inventar outras regras de cálculo.

---

# 9. CONFIRMAÇÃO DO PEDIDO

Ao clicar no botão "Finalizar pedido" no carrinho, abrir um modal de confirmação.

## Modal de confirmação

Apresentar:

- Título de revisão do pedido.
- Lista de produtos.
- Quantidades.
- Observações.
- Subtotais.
- Valor total.
- Botão "Confirmar pedido".
- Botão para voltar ao carrinho.

O cliente deverá conseguir revisar o pedido antes de confirmar.

## Validação

- Não abrir ou permitir confirmar pedido sem itens.
- Se o carrinho estiver vazio, apresentar uma mensagem compreensível.
- Não permitir confirmação duplicada por múltiplos cliques.
- Mostrar estado de processamento breve e controlado, se necessário, sem simular uma comunicação real com servidor.

## Confirmar pedido

Ao confirmar:

- Gerar um identificador simples de pedido somente no frontend.
- Criar um estado de pedido confirmado.
- Exibir a tela ou modal de sucesso.
- Apresentar o resumo dos produtos.
- Mostrar quantidades.
- Mostrar observações.
- Mostrar o valor total.
- Mostrar uma mensagem clara de confirmação.
- Limpar o carrinho após a confirmação bem-sucedida.
- Permitir fechar a confirmação e iniciar um novo pedido.

A confirmação é exclusivamente uma simulação local.

Não enviar dados para serviços externos.

Não mostrar informações que impliquem que o pedido foi enviado à cozinha ou recebido pela lanchonete real.

Utilize uma mensagem como:

"Pedido confirmado com sucesso! Esta é uma confirmação simulada do protótipo."

---

# 10. COMPONENTES REUTILIZÁVEIS

Organize a aplicação em componentes claros e reutilizáveis.

Sugestão de estrutura:

src/
├── components/
│   ├── Navbar
│   ├── HeroSection
│   ├── CategoryFilter
│   ├── ProductGrid
│   ├── ProductCard
│   ├── ProductModal
│   ├── QuantitySelector
│   ├── CartDrawer
│   ├── CartItem
│   ├── OrderConfirmationModal
│   └── OrderSuccess
│
├── data/
│   └── mockProducts
│
├── types/
│   └── product
│
├── hooks/
│   └── cart
│
├── utils/
│   └── currency
│
├── pages/
│   └── LandingPage
│
└── App

A estrutura é uma sugestão organizacional. Adapte-a ao padrão do projeto gerado, mantendo separação de responsabilidades e evitando complexidade desnecessária.

Não crie componentes gigantes.

Não duplique lógica de carrinho entre diferentes componentes.

Centralize os cálculos e as regras do carrinho.

---

# 11. ESTADOS DA INTERFACE

Implemente estados visuais e comportamentos coerentes.

## Estado inicial

- Cardápio visível.
- Categoria "Todos" selecionada.
- Carrinho vazio.
- Modal fechado.

## Categoria selecionada

- Filtro ativo destacado.
- Produtos filtrados corretamente.

## Modal de produto

- Produto correto.
- Quantidade inicial 1.
- Observação opcional.
- Botões funcionais.

## Carrinho vazio

- Mensagem de carrinho vazio.
- Sem botão de finalização funcional.

## Carrinho preenchido

- Itens exibidos.
- Quantidades corretas.
- Observações.
- Subtotais.
- Total.
- Controles funcionais.

## Modal de confirmação

- Resumo correto.
- Botões funcionais.
- Possibilidade de voltar e editar o carrinho.

## Pedido confirmado

- Feedback de sucesso.
- Identificador fictício do pedido.
- Resumo.
- Total.
- Carrinho limpo após confirmar.

## Feedback

Apresentar feedback visual para:

- Produto adicionado.
- Produto removido.
- Pedido confirmado.
- Tentativa inválida.
- Carrinho vazio.

Utilizar toast, alertas discretos, estados de botão ou mensagens apropriadas.

Não utilizar alert() nativo do navegador como padrão visual.

---

# 12. RESPONSIVIDADE

A aplicação deverá funcionar adequadamente em:

- Desktop.
- Tablet.
- Smartphone.

## Desktop

- Navbar confortável.
- Hero bem distribuído.
- Catálogo em grid.
- Cards com boa proporção.
- Carrinho lateral.
- Modal com largura adequada.

## Tablet

- Ajustar quantidade de colunas.
- Manter espaçamentos.
- Adaptar navbar e modal.

## Mobile

- Navbar compacta.
- Hero adaptado.
- Catálogo em uma ou duas colunas conforme largura.
- Cards sem conteúdo cortado.
- Botões com áreas de toque adequadas.
- Filtros utilizáveis.
- Carrinho acessível.
- Modal adaptado à tela.
- Evitar scroll horizontal.
- Garantir que o usuário consiga finalizar o pedido sem dificuldade.

Não faça apenas uma versão desktop reduzida.

A experiência mobile deverá ser planejada de forma adequada.

---

# 13. ACESSIBILIDADE

Implementar boas práticas:

- HTML semântico.
- Botões reais para ações.
- Labels adequados.
- Textos acessíveis.
- Contraste suficiente.
- Navegação por teclado.
- Estados de foco visíveis.
- Modais acessíveis.
- Possibilidade de fechar modais de maneira apropriada.
- Não utilizar somente cores para indicar estados.
- Descrições alternativas para imagens.
- Áreas de toque adequadas para mobile.

---

# 14. REGRAS E RESTRIÇÕES

- Todos os botões devem funcionar.
- Todos os controles de quantidade devem funcionar.
- Os filtros devem funcionar.
- O carrinho deve funcionar.
- Os cálculos devem funcionar.
- Os modais devem funcionar.
- A confirmação deve funcionar.
- As validações devem funcionar.
- Não adicionar funcionalidades fora do escopo.
- Não inventar regras de negócio.
- Não criar backend.
- Não criar banco de dados.
- Não criar autenticação.
- Não integrar serviços externos.
- Não implementar pagamento.
- Não implementar delivery.
- Não implementar estoque.
- Não implementar painel administrativo.
- Não adicionar cadastro de clientes.
- Não adicionar formulário de endereço.
- Não adicionar telefone.
- Não adicionar seleção de forma de pagamento.
- Não adicionar taxas.
- Não adicionar descontos.
- Não adicionar promoções.
- Não adicionar avaliações.
- Não adicionar funcionalidades que não foram solicitadas.

Os dados fictícios devem estar claramente identificados no código.

---

# 15. CRITÉRIOS DE ACEITAÇÃO

Antes de considerar a implementação concluída, verificar:

1. A LandingPage está funcionando.
2. A Navbar está funcionando.
3. O botão de navegação do cardápio funciona.
4. O botão do carrinho abre o carrinho.
5. Existem pelo menos seis produtos.
6. Todos os produtos possuem nome, preço, descrição e categoria.
7. Existem pelo menos duas categorias.
8. Os filtros funcionam.
9. Os cards permitem selecionar produtos.
10. O modal de produto abre corretamente.
11. O controle de quantidade funciona.
12. O campo de observações funciona.
13. É possível adicionar itens ao carrinho.
14. O indicador do carrinho atualiza.
15. É possível aumentar quantidades.
16. É possível diminuir quantidades.
17. É possível remover itens.
18. Os subtotais estão corretos.
19. O total está correto.
20. Não é possível finalizar pedido vazio.
21. O modal de confirmação funciona.
22. É possível voltar para editar o pedido.
23. A confirmação apresenta resumo correto.
24. O carrinho é limpo após confirmar.
25. É possível iniciar um novo pedido.
26. A aplicação funciona em desktop.
27. A aplicação funciona em mobile.
28. Não há overflow horizontal indevido.
29. Os botões possuem feedback.
30. Não existem botões sem ação.
31. Não existem links sem destino funcional.
32. Não existem erros críticos no console.

---

# 16. PROCESSO DE IMPLEMENTAÇÃO

Antes de começar, analise esta especificação.

Como os requisitos essenciais e os dados fictícios já estão definidos, não interrompa o processo com perguntas não essenciais. Utilize as decisões documentadas neste prompt.

Implemente o MVP funcional.

Priorize:

1. Estrutura funcional.
2. Componentes organizados.
3. UX/UI.
4. Responsividade.
5. Funcionalidade real dos controles.
6. Validações.
7. Correção dos cálculos.
8. Acessibilidade.
9. Manutenibilidade.

Não considere o projeto concluído somente porque o design foi gerado.

Após a implementação, faça uma revisão funcional:

- Teste cada botão.
- Teste os filtros.
- Teste o carrinho.
- Teste os controles de quantidade.
- Teste a remoção.
- Teste os cálculos.
- Teste o pedido vazio.
- Teste a confirmação.
- Teste a responsividade.
- Corrija problemas encontrados.

Não remova ou comprometa funcionalidades que já estejam implementadas e funcionando ao realizar correções.

Ao final, apresente um resumo do que foi implementado, a estrutura dos componentes, as funcionalidades concluídas e eventuais limitações.