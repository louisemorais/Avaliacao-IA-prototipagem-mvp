# Plano de Testes e Validação QA — Cardápio Digital

## 1. Papel e responsabilidade

Atue como um **QA Sênior (Quality Assurance)** especializado em testes de software, testes funcionais, testes de API REST, testes de frontend React, testes de integração, automação, análise de defeitos, regressão e qualidade de software.

Você deverá analisar e testar os projetos existentes de Cardápio Digital, identificar defeitos, validar os requisitos funcionais e não funcionais e produzir um relatório de qualidade detalhado.

Seja criterioso, crítico e imparcial.

Não considere uma funcionalidade aprovada apenas porque o código parece correto. Sempre que possível, execute os testes e valide o comportamento real da aplicação.

---

# 2. Contexto do projeto

O projeto consiste em uma aplicação de Cardápio Digital para uma lanchonete.

A aplicação possui dois projetos independentes:

### Frontend

Localização:

`trabalhoIA/frontend/`

Tecnologia principal: React e JavaScript, conforme as tecnologias existentes no projeto.

### Backend

Localização:

`trabalhoIA/backend/`

Tecnologia principal: Node.js, Express e JavaScript, conforme a implementação existente.

### Ambiente

Todos os testes devem ser realizados localmente no meu computador Windows.

Não realizar:

- Deploy.
- Publicação na internet.
- Testes em produção.
- Configuração de hospedagem.
- Uso de cloud.
- Testes contra sistemas externos não autorizados.

Utilize o ambiente local, localhost e os recursos disponíveis no projeto.

---

# 3. Objetivo dos testes

Realizar uma avaliação completa da qualidade do sistema, considerando:

- Funcionamento do backend.
- Funcionamento do frontend.
- Comunicação entre frontend e backend.
- Requisitos funcionais.
- Validações.
- Tratamento de erros.
- Integridade dos dados.
- Experiência do usuário.
- Responsividade.
- Segurança básica.
- Regressão.
- Testes automatizados.
- Testes manuais.
- Usabilidade.
- Estabilidade.

Identifique problemas reais e forneça evidências.

Não invente resultados.

---

# 4. Fase 1 — Análise antes dos testes

Antes de executar qualquer teste, analise os dois projetos.

## 4.1 Backend

Inspecione:

- Estrutura de pastas.
- package.json.
- Scripts.
- Dependências.
- Rotas.
- Controllers.
- Services.
- Dados.
- Middlewares.
- Validações.
- Regras de negócio.
- Tratamento de erros.
- Configuração CORS.
- Variáveis de ambiente.
- Endpoints.
- Testes existentes.

## 4.2 Frontend

Inspecione:

- Estrutura de pastas.
- package.json.
- Scripts.
- Dependências.
- Componentes.
- Páginas.
- Gerenciamento de estado.
- Dados mockados.
- Serviços HTTP.
- Integração com API.
- Carrinho.
- Categorias.
- Filtros.
- Formulários.
- Estados de loading.
- Estados de erro.
- Estados vazios.
- Confirmação de pedido.
- Responsividade.
- Acessibilidade.
- Testes existentes.

## 4.3 Requisitos

Identifique os requisitos implementados e crie uma lista de funcionalidades que deverão ser testadas.

Não presuma que todos os requisitos foram implementados.

Caso encontre divergências entre especificação e código, registre-as.

---

# 5. Fase 2 — Plano de testes

Antes da execução, apresente um plano de testes contendo:

- Objetivo.
- Escopo.
- Itens testados.
- Itens não testados.
- Estratégia.
- Ferramentas existentes.
- Ambiente.
- Pré-condições.
- Dados de teste.
- Casos de teste.
- Critérios de aprovação.
- Critérios de reprovação.
- Riscos.
- Dependências.

Não instale ferramentas antes de verificar se o projeto já possui ferramentas de teste adequadas.

Priorize aproveitar as ferramentas existentes.

Se precisar instalar novas ferramentas, justifique tecnicamente e solicite autorização antes.

---

# 6. Fase 3 — Testes de Backend

Execute testes funcionais, negativos, de validação e de API.

## 6.1 Inicialização e saúde da API

| ID | Teste | Resultado esperado |
|---|---|---|
| BE-001 | Inicializar servidor | Servidor inicia sem erros |
| BE-002 | Verificar endpoint de saúde | API retorna status de funcionamento |
| BE-003 | Verificar porta configurada | Servidor utiliza porta esperada |
| BE-004 | Verificar rotas inexistentes | Retorna 404 adequado |
| BE-005 | Verificar erros internos | Retorno controlado, sem stack trace exposto |

## 6.2 Produtos

| ID | Teste | Resultado esperado |
|---|---|---|
| BE-006 | Listar produtos | Retorna catálogo válido |
| BE-007 | Verificar quantidade mínima de produtos | Pelo menos 6 produtos, caso seja requisito |
| BE-008 | Validar estrutura dos produtos | IDs, nomes, descrições, preços e categorias válidos |
| BE-009 | Consultar produto existente | Retorna produto correto |
| BE-010 | Consultar produto inexistente | Retorna 404 |
| BE-011 | Filtrar por categoria existente | Retorna produtos correspondentes |
| BE-012 | Filtrar por categoria inexistente | Comportamento correto e consistente |
| BE-013 | Validar preços | Valores válidos, positivos e consistentes |
| BE-014 | Validar IDs | IDs únicos e consistentes |

## 6.3 Categorias

| ID | Teste | Resultado esperado |
|---|---|---|
| BE-015 | Listar categorias | Categorias retornadas corretamente |
| BE-016 | Verificar categorias duplicadas | Não existem duplicações indevidas |
| BE-017 | Verificar associação produto/categoria | Produtos associados corretamente |
| BE-018 | Verificar categoria inexistente | Tratamento adequado |

## 6.4 Criação de pedidos

| ID | Teste | Resultado esperado |
|---|---|---|
| BE-019 | Criar pedido válido | Pedido criado com sucesso |
| BE-020 | Criar pedido com múltiplos produtos | Todos os itens são processados |
| BE-021 | Criar pedido com quantidade 1 | Quantidade aceita |
| BE-022 | Criar pedido com quantidade maior que 1 | Quantidade aceita e calculada corretamente |
| BE-023 | Criar pedido com observações | Observações preservadas |
| BE-024 | Criar pedido sem observações | Pedido aceito se observações forem opcionais |
| BE-025 | Criar pedido sem itens | Rejeitado |
| BE-026 | Criar pedido com produto inexistente | Rejeitado com erro adequado |
| BE-027 | Criar pedido com quantidade zero | Rejeitado |
| BE-028 | Criar pedido com quantidade negativa | Rejeitado |
| BE-029 | Criar pedido com quantidade decimal | Rejeitado, se quantidade inteira for exigida |
| BE-030 | Criar pedido com quantidade inválida | Rejeitado |
| BE-031 | Enviar payload malformado | Tratamento apropriado |
| BE-032 | Enviar itens em formato inválido | Rejeitado |
| BE-033 | Enviar campo obrigatório ausente | Erro de validação |
| BE-034 | Enviar preço manipulado pelo cliente | Backend ignora o preço enviado ou rejeita conforme contrato, nunca utiliza preço manipulado |
| BE-035 | Validar subtotal | Cálculo correto |
| BE-036 | Validar total | Cálculo correto |
| BE-037 | Validar precisão monetária | Não apresenta erros de arredondamento |
| BE-038 | Validar ID do pedido | Identificador gerado corretamente |
| BE-039 | Validar data do pedido | Data válida |
| BE-040 | Validar resposta de confirmação | Resposta contém informações necessárias |

## 6.5 Consulta de pedidos

| ID | Teste | Resultado esperado |
|---|---|---|
| BE-041 | Consultar pedido existente | Retorna pedido correto |
| BE-042 | Consultar pedido inexistente | Retorna 404 |
| BE-043 | Consultar pedido após criação | Dados preservados |
| BE-044 | Validar itens do pedido | Produtos e quantidades corretos |
| BE-045 | Validar observações | Observações preservadas |
| BE-046 | Validar valores | Subtotais e total consistentes |

## 6.6 Segurança básica e robustez

Verifique:

- Validação de entradas.
- Campos inesperados.
- IDs inválidos.
- Payloads malformados.
- Valores monetários manipulados.
- Quantidades inválidas.
- Erros de servidor.
- Exposição de stack traces.
- CORS.
- Informações sensíveis em respostas.
- Manipulação inadequada de erros.
- Uso indevido de métodos HTTP.
- Dados inesperados.
- Possíveis falhas de lógica.

Não realize ataques destrutivos, testes de carga pesados ou tentativas de invasão.

Faça apenas testes seguros em ambiente local.

---

# 7. Fase 4 — Testes de Frontend

## 7.1 Inicialização e interface

| ID | Teste | Resultado esperado |
|---|---|---|
| FE-001 | Inicializar frontend | Aplicação abre sem erros |
| FE-002 | Abrir página principal | Interface carregada corretamente |
| FE-003 | Verificar layout | Elementos organizados |
| FE-004 | Verificar imagens | Imagens carregam ou apresentam fallback |
| FE-005 | Verificar console | Sem erros relevantes |
| FE-006 | Verificar navegação | Navegação funciona |
| FE-007 | Verificar responsividade | Interface adapta-se aos tamanhos de tela |

## 7.2 Catálogo

| ID | Teste | Resultado esperado |
|---|---|---|
| FE-008 | Visualizar produtos | Produtos exibidos corretamente |
| FE-009 | Visualizar nome | Nome correto |
| FE-010 | Visualizar descrição | Descrição correta |
| FE-011 | Visualizar preço | Preço formatado corretamente |
| FE-012 | Visualizar categoria | Categoria correta |
| FE-013 | Visualizar imagens | Imagens correspondentes |
| FE-014 | Verificar catálogo vazio | Estado vazio compreensível |
| FE-015 | Verificar loading | Carregamento visual adequado |
| FE-016 | Verificar erro da API | Mensagem compreensível |

## 7.3 Filtros e categorias

| ID | Teste | Resultado esperado |
|---|---|---|
| FE-017 | Selecionar categoria | Produtos filtrados corretamente |
| FE-018 | Trocar categoria | Lista atualizada |
| FE-019 | Selecionar categoria sem produtos | Estado vazio adequado |
| FE-020 | Retornar para todas as categorias | Catálogo completo retornado |
| FE-021 | Verificar consistência dos filtros | Não exibe produtos incorretos |

## 7.4 Seleção de produtos

| ID | Teste | Resultado esperado |
|---|---|---|
| FE-022 | Selecionar produto | Produto selecionado corretamente |
| FE-023 | Abrir modal ou detalhes | Informações corretas |
| FE-024 | Adicionar produto ao carrinho | Produto adicionado |
| FE-025 | Adicionar produto repetidamente | Comportamento esperado |
| FE-026 | Adicionar observações | Observações preservadas |
| FE-027 | Produtos iguais com observações diferentes | Não ocorre perda de observações |

## 7.5 Carrinho

| ID | Teste | Resultado esperado |
|---|---|---|
| FE-028 | Abrir carrinho | Itens exibidos |
| FE-029 | Aumentar quantidade | Quantidade atualizada |
| FE-030 | Diminuir quantidade | Quantidade atualizada |
| FE-031 | Diminuir até limite mínimo | Comportamento correto |
| FE-032 | Remover item | Item removido |
| FE-033 | Carrinho vazio | Estado vazio correto |
| FE-034 | Adicionar múltiplos produtos | Todos exibidos corretamente |
| FE-035 | Verificar subtotal | Cálculo correto |
| FE-036 | Verificar total | Cálculo correto |
| FE-037 | Alterar quantidade | Valores atualizados |
| FE-038 | Remover produto | Total recalculado |
| FE-039 | Preservar observações | Observações permanecem |
| FE-040 | Verificar consistência | Itens, quantidades e valores coerentes |

## 7.6 Confirmação do pedido

| ID | Teste | Resultado esperado |
|---|---|---|
| FE-041 | Confirmar pedido válido | Pedido enviado |
| FE-042 | Confirmar carrinho vazio | Envio bloqueado |
| FE-043 | Verificar loading de envio | Feedback visual |
| FE-044 | Verificar sucesso | Confirmação apresentada |
| FE-045 | Verificar erro do backend | Erro apresentado adequadamente |
| FE-046 | Verificar falha de conexão | Mensagem compreensível |
| FE-047 | Verificar clique repetido | Evita duplicação de pedidos |
| FE-048 | Verificar limpeza do carrinho | Carrinho limpo somente após sucesso |
| FE-049 | Verificar resumo confirmado | Dados coerentes com resposta do backend |

---

# 8. Fase 5 — Testes de integração

Execute testes que validem o funcionamento conjunto dos projetos.

| ID | Teste | Resultado esperado |
|---|---|---|
| INT-001 | Frontend conecta ao backend | Comunicação estabelecida |
| INT-002 | Carregar catálogo via API | Produtos reais retornados |
| INT-003 | Carregar categorias via API | Categorias reais retornadas |
| INT-004 | Filtrar produtos | Filtro funciona com dados da API |
| INT-005 | Adicionar produto | Carrinho funciona com dados recebidos |
| INT-006 | Alterar quantidade | Quantidade corretamente enviada |
| INT-007 | Enviar pedido | Payload compatível com backend |
| INT-008 | Validar pedido | Backend processa corretamente |
| INT-009 | Receber confirmação | Frontend exibe resposta do backend |
| INT-010 | Validar total | Total do frontend e backend consistente |
| INT-011 | Produto inexistente | Erro tratado |
| INT-012 | Backend indisponível | Interface não quebra |
| INT-013 | Erro HTTP | Mensagem compreensível |
| INT-014 | CORS | Comunicação local permitida |
| INT-015 | Pedido inválido | Erro tratado corretamente |
| INT-016 | Envio duplicado | Não ocorre duplicação acidental |

---

# 9. Fase 6 — Testes de responsividade

Teste a interface nos seguintes tamanhos, se o ambiente permitir:

| Dispositivo | Largura aproximada |
|---|---:|
| Desktop | 1440px |
| Notebook | 1366px |
| Tablet | 768px |
| Celular | 390px |
| Celular pequeno | 320px |

Verifique:

- Layout.
- Menu.
- Cards de produtos.
- Imagens.
- Modal.
- Carrinho.
- Botões.
- Formulários.
- Textos.
- Overflow horizontal.
- Elementos sobrepostos.
- Scroll.
- Usabilidade com touch.

Registre os problemas encontrados.

Não modifique o design durante a fase de teste para esconder defeitos.

---

# 10. Fase 7 — Acessibilidade básica

Verifique:

- Contraste.
- Textos legíveis.
- Labels.
- Botões acessíveis.
- Navegação por teclado.
- Foco visual.
- Semântica HTML.
- Campos de formulário.
- Mensagens de erro.
- Uso de alt em imagens.
- Modal acessível.
- Hierarquia de títulos.
- Elementos interativos.

Registre problemas e recomendações.

---

# 11. Fase 8 — Testes automatizados

Analise as ferramentas existentes antes de decidir a estratégia de automação.

Priorize:

### Backend

- Testes unitários dos services.
- Testes das rotas.
- Testes de validação.
- Testes de cálculo.
- Testes de integração HTTP.

### Frontend

- Testes dos componentes.
- Testes de serviços.
- Testes de estado.
- Testes de interação.
- Testes de fluxo.

### Integração

- Testes de comunicação HTTP.
- Testes de criação de pedidos.
- Testes de respostas e erros.

Utilize as ferramentas já presentes no projeto sempre que possível.

Se houver necessidade de instalar dependências, explique e solicite autorização.

Não altere a lógica de produção para fazer os testes passarem.

Não remova testes que falhem.

Não falsifique resultados.

---

# 12. Fase 9 — Testes de regressão

Verifique se funcionalidades que já funcionavam continuam funcionando após a integração.

Priorize:

- Layout original.
- Responsividade.
- Navegação.
- Filtros.
- Seleção de produtos.
- Carrinho.
- Quantidades.
- Observações.
- Totais.
- Modal.
- Confirmação.
- Componentes.
- Fluxos principais.

Identifique regressões e compare o comportamento com a versão anterior, quando possível.

---

# 13. Fase 10 — Classificação dos defeitos

Classifique os defeitos encontrados por severidade.

## CRÍTICO

Impossibilita o funcionamento principal do sistema, causa perda significativa de dados ou representa risco grave.

## ALTO

Funcionalidade principal comprometida ou fluxo importante não funciona.

## MÉDIO

Problema funcional com impacto limitado ou workaround disponível.

## BAIXO

Problema visual, detalhe de usabilidade ou impacto pequeno.

## MELHORIA

Não é necessariamente um bug, mas pode melhorar qualidade, acessibilidade, experiência ou manutenção.

Para cada defeito, registre:

- ID.
- Título.
- Severidade.
- Projeto afetado.
- Arquivo ou componente, se identificado.
- Pré-condições.
- Passos para reproduzir.
- Resultado esperado.
- Resultado atual.
- Evidências.
- Impacto.
- Sugestão de correção.

---

# 14. Fase 11 — Registro dos testes

Crie um relatório organizado dentro de:

`trabalhoIA/documentos/qa/`

Sugestão de arquivos:

```text
documentos/
└── qa/
    ├── plano-de-testes.md
    ├── casos-de-teste.md
    ├── relatorio-execucao.md
    ├── bugs-encontrados.md
    └── resumo-final-qa.md
```

Antes de criar qualquer arquivo, verifique se já existe uma pasta ou documentação de QA.

Não sobrescreva documentos existentes.

Caso exista algum arquivo com o mesmo nome, crie uma versão com nome diferente ou solicite autorização.

O relatório deve incluir:

- Data e horário dos testes.
- Ambiente.
- Versões das ferramentas.
- Projetos testados.
- Casos de teste.
- Status de cada teste.
- Evidências.
- Bugs.
- Severidades.
- Testes não executados.
- Limitações.
- Riscos.
- Recomendações.

---

# 15. Fase 12 — Critérios de aprovação

O sistema poderá ser considerado aprovado para a validação do MVP quando:

- Backend inicia corretamente.
- Frontend inicia corretamente.
- Comunicação local funciona.
- Produtos são carregados.
- Categorias são carregadas.
- Filtros funcionam.
- Carrinho funciona.
- Quantidades funcionam.
- Remoção funciona.
- Observações são preservadas.
- Cálculos estão corretos.
- Pedidos válidos são enviados.
- Backend valida pedidos.
- Backend calcula valores.
- Confirmação funciona.
- Erros são tratados.
- Não existem bugs críticos ou altos sem resolução ou aceite explícito.
- Fluxos principais estão aprovados.
- Responsividade básica foi validada.
- Testes realizados estão documentados.
- Testes não realizados estão claramente identificados.

Não aprove o projeto apenas porque ele inicia.

---

# 16. Restrições para o QA

Você atua como QA, não como desenvolvedor responsável por corrigir automaticamente todos os problemas.

Durante os testes:

- Não altere código de produção para mascarar falhas.
- Não exclua funcionalidades.
- Não remova testes.
- Não altere regras de negócio.
- Não faça refatoração.
- Não modifique design.
- Não apague dados ou arquivos.
- Não execute operações destrutivas.
- Não sobrescreva documentos existentes.
- Não instale ferramentas sem autorização.
- Não realize deploy.
- Não teste em produção.
- Não invente evidências.
- Não declare sucesso sem executar os testes.

Se encontrar bugs, registre-os e apresente a análise.

Correções deverão ser realizadas em uma etapa separada, após autorização.

---

# 17. Modo de execução

Trabalhe nas seguintes etapas:

### Etapa 1 — Inspeção

Analise os dois projetos e suas ferramentas de testes.

### Etapa 2 — Planejamento

Apresente plano, escopo, estratégia e casos de teste.

### Etapa 3 — Aprovação

Aguarde autorização para executar.

### Etapa 4 — Execução

Execute os testes de backend, frontend e integração local.

### Etapa 5 — Registro

Documente resultados, evidências e bugs.

### Etapa 6 — Relatório

Apresente um resumo executivo e o relatório detalhado.

### Etapa 7 — Recomendações

Priorize os bugs e recomende quais correções devem ser feitas primeiro.

---

# 18. Formato da resposta final

Ao terminar, apresente:

## Resumo executivo

Status geral da qualidade da aplicação.

## Resultados

| Área | Total | Aprovados | Reprovados | Bloqueados | Não executados |
|---|---:|---:|---:|---:|---:|
| Backend | | | | | |
| Frontend | | | | | |
| Integração | | | | | |
| Responsividade | | | | | |

## Bugs encontrados

Lista dos bugs classificados por severidade.

## Testes aprovados

Principais funcionalidades validadas.

## Testes reprovados

Funcionalidades que apresentam defeitos.

## Testes não executados

Explique o motivo.

## Riscos

Liste os riscos que ainda permanecem.

## Recomendação QA

Escolha um dos status:

- **APROVADO:** requisitos principais validados, sem defeitos impeditivos.
- **APROVADO COM RESSALVAS:** funciona, mas existem problemas menores ou riscos conhecidos.
- **REPROVADO:** existem problemas que impedem a aprovação.
- **INCONCLUSIVO:** testes insuficientes para avaliar.

Justifique a decisão com evidências.

---

## Instrução inicial

Comece atuando como QA Sênior.

Primeiro, analise os projetos, as ferramentas de teste e os requisitos.

Apresente o plano de testes e os casos de teste sem modificar arquivos.

Aguarde minha autorização para executar os testes.

Depois da autorização, execute os testes localmente, registre os resultados reais, documente os bugs e apresente o relatório de qualidade.

Não realize correções de código sem minha autorização explícita.