# Projeto Cardápio Digital — Reorganização Local e Integração Frontend/Backend

Atue como Arquiteto de Software Sênior e Desenvolvedor Full Stack especializado em React, JavaScript, Node.js, Express, APIs REST, arquitetura em camadas, integração frontend/backend, Git, testes e organização de projetos.

Tenho dois projetos desenvolvidos separadamente e preciso reorganizá-los em uma estrutura centralizada, analisar suas arquiteturas e posteriormente integrá-los para que o frontend React consuma o backend real.

Todo o trabalho deve ser realizado localmente no meu computador Windows. Não quero deploy, hospedagem ou publicação na internet.


# FASE 1 — REORGANIZAÇÃO DOS PROJETOS LOCAIS

## 1. Objetivo

Reorganize os projetos locais do Cardápio Digital, centralizando todos os arquivos dentro da pasta principal `trabalhoIA`.

Não recrie os projetos do zero.

Não substitua projetos existentes.

Não exclua arquivos.

A reorganização deve preservar o conteúdo e permitir que ambos continuem funcionando localmente.

## 2. Projetos de origem

### Frontend

Caminho original:

`C:\Users\louise34383726\Desktop\pixel-perfect-replica`

### Backend

Caminho original:

`C:\Users\louise34383726\Desktop\backendLanchonete`

### Projeto principal

Utilize a pasta principal `trabalhoIA` existente no meu computador.

Caso seja necessário determinar seu caminho, verifique os diretórios locais e o workspace aberto no VS Code.

Se o caminho não puder ser identificado com segurança, solicite confirmação antes de realizar qualquer operação.

Não crie uma segunda pasta `trabalhoIA` se já existir uma pasta principal com esse nome.

## 3. Estrutura desejada

Organize os projetos dentro da pasta principal, conforme:

```text
trabalhoIA/
├── frontend/
│   └── arquivos existentes do projeto React
│
├── backend/
│   └── arquivos existentes do projeto Node.js/Express
│
├── documentos/
│   └── todos os arquivos existentes preservados
│
├── prompts/
│   └── todos os arquivos existentes preservados
│
└── demais arquivos e pastas existentes
```

A estrutura representa a organização desejada, mas não significa que arquivos ou pastas existentes possam ser apagados ou substituídos.

## 4. Regras obrigatórias de reorganização

1. Preserve integralmente a pasta `documentos/`, incluindo arquivos, subdiretórios e conteúdo.
2. Preserve integralmente a pasta `prompts/`, incluindo arquivos, subdiretórios e conteúdo.
3. Não exclua, sobrescreva ou perca nenhum arquivo existente na pasta principal.
4. Centralize o frontend em `frontend/`.
5. Centralize o backend em `backend/`.
6. Preserve funcionalidades, dependências, configurações e arquivos de ambiente.
7. Preserve os históricos Git existentes.
8. Antes de qualquer alteração, analise a estrutura atual e identifique conflitos.
9. Prefira copiar os projetos para a estrutura centralizada, mantendo os diretórios originais intactos.
10. Não execute operações destrutivas.
11. Não utilize comandos que possam apagar ou sobrescrever arquivos sem uma verificação prévia.
12. Não remova arquivos de configuração, arquivos ocultos, arquivos de ambiente, arquivos de IDE ou arquivos Git.
13. Não misture o histórico Git do frontend com o do backend.
14. Não inicialize um novo Git nos projetos se eles já possuem repositórios.
15. Não altere o histórico de commits.
16. Preserve os arquivos `package.json`, lockfiles, configurações, scripts e dependências existentes.
17. Caso haja conflito de nomes, não sobrescreva. Apresente o conflito e proponha uma solução segura.
18. Se a pasta `frontend/` ou `backend/` já possuir conteúdo, analise antes de copiar qualquer coisa.
19. Não mova ou exclua os diretórios originais.
20. Caso não seja possível garantir a preservação de algum arquivo ou histórico, interrompa a operação e informe o problema.

## 5. Preservação do Git

Analise a situação Git de ambos os projetos.

Verifique:

- Se o frontend possui `.git`.
- Se o backend possui `.git`.
- Se a pasta principal `trabalhoIA` possui `.git`.
- Se existem arquivos modificados ou não commitados.
- Se existem commits recentes.
- Se há arquivos ignorados importantes.

Preserve os repositórios Git originais dentro das respectivas pastas centralizadas, se existirem.

A estrutura pode conter repositórios independentes:

```text
trabalhoIA/
├── frontend/
│   └── .git/
├── backend/
│   └── .git/
└── ...
```

Não transforme os dois projetos em um único repositório sem autorização.

Não exclua nenhum `.git`.

Não execute comandos como `git reset --hard`, `git clean`, `git checkout` destrutivo ou similares.

Se houver arquivos modificados ou não commitados, preserve-os e informe a situação.

## 6. Procedimento de reorganização

Antes de realizar qualquer cópia:

1. Inspecione a pasta principal.
2. Inspecione o frontend original.
3. Inspecione o backend original.
4. Identifique o conteúdo das pastas de destino.
5. Identifique arquivos com nomes conflitantes.
6. Identifique repositórios Git.
7. Identifique configurações que utilizem caminhos absolutos.
8. Identifique arquivos de ambiente e configurações locais.
9. Apresente um plano de reorganização.
10. Aguarde minha aprovação antes de realizar as operações de cópia.

Após minha aprovação:

- Copie o frontend para `trabalhoIA/frontend/`.
- Copie o backend para `trabalhoIA/backend/`.
- Preserve todos os arquivos e subdiretórios.
- Preserve os históricos Git existentes.
- Preserve `documentos/`, `prompts/` e os demais conteúdos da pasta principal.
- Não apague os projetos originais.

Caso o projeto possua dependências instaladas, avalie se elas precisam ser copiadas ou reinstaladas. Não exclua dependências sem autorização.

## 7. Validação após reorganização

Depois da cópia, compare os diretórios de origem com os destinos.

Verifique:

- Existência dos arquivos.
- Existência dos diretórios.
- Preservação dos arquivos ocultos.
- Preservação dos arquivos Git.
- Preservação de configurações.
- Preservação de arquivos de ambiente.
- Preservação de dependências e lockfiles.
- Integridade geral da estrutura.

Não considere a reorganização concluída apenas porque as pastas foram criadas.

---

# FASE 2 — ANÁLISE ARQUITETURAL DOS PROJETOS

Após concluir a reorganização e validar a preservação dos arquivos, analise os projetos centralizados.

Diretórios:

Frontend:

`trabalhoIA/frontend/`

Backend:

`trabalhoIA/backend/`

Nesta fase, não modifique o código de integração.

## 8. Análise do frontend

Analise:

- Estrutura de arquivos e diretórios.
- Tecnologias utilizadas.
- Dependências.
- Scripts.
- Componentes React.
- Páginas.
- Gerenciamento de estado.
- Organização dos dados.
- Dados mockados.
- Catálogo de produtos.
- Categorias.
- Filtros.
- Seleção de produtos.
- Quantidades.
- Carrinho.
- Observações.
- Subtotais e totais.
- Fluxo de confirmação do pedido.
- Estados de loading, erro, vazio e sucesso.
- Responsividade.
- Configurações.
- Existência de serviços HTTP.
- Funcionalidades existentes.

Identifique quais partes precisarão ser adaptadas para consumir o backend.

## 9. Análise do backend

Analise:

- Estrutura de diretórios.
- Tecnologias.
- Dependências.
- Configuração do Express.
- Ponto de entrada do servidor.
- Rotas.
- Controllers.
- Services.
- Dados.
- Armazenamento.
- Middlewares.
- Validações.
- Tratamento de erros.
- CORS.
- Variáveis de ambiente.
- Endpoints.
- Payloads.
- Formatos de respostas.
- Identificadores.
- Regras de negócio.
- Cálculos monetários.
- Testes.
- Scripts de execução.
- Funcionalidades implementadas.

Verifique se o backend realmente está funcional.

Não presuma que endpoints