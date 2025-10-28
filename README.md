# **Sistema de Backend - Agenda Pessoal e Tarefas**

Este é o repositório do backend para o projeto **"Sistema Web de Agenda Pessoal e Tarefas"**. O sistema é construído com Node.js e Express, utilizando PostgreSQL como banco de dados. O projeto já contempla a autenticação de usuários, operações CRUD e integração parcial com a Google Calendar API.

---

### **VISÃO GERAL DA ARQUITETURA**

O backend segue a arquitetura **MVC (Model-View-Controller)** para organizar o código em camadas lógicas:
* **`models`**: Define a estrutura dos dados e a comunicação com o banco de dados.
* **`controllers`**: Contém a lógica de negócio, processando as requisições e interagindo com os modelos.
* **`routes`**: Gerencia as rotas da API, direcionando as requisições para os controladores.
* **`middlewares`**: Funções que são executadas entre a requisição e a resposta, como a validação de tokens de autenticação.

A comunicação com o frontend é feita por meio de uma **API RESTful**.

---

### **PRÉ-REQUISITOS**

Antes de começar, certifique-se de que você tem o seguinte software instalado em sua máquina:
* **Node.js e npm:** [Baixe e instale a versão LTS](https://nodejs.org/pt-br/download/).
* **PostgreSQL:** [Baixe e instale o banco de dados](https://www.postgresql.org/download/).
* **Ferramenta de API:** O [Postman](https://www.postman.com/downloads/) ou o [Insomnia](https://insomnia.rest/download/) são recomendados para testar os endpoints da API.

---

### **INSTALAÇÃO E CONFIGURAÇÃO**

Siga os passos abaixo para configurar e rodar o projeto em seu ambiente local.

#### 1. INSTALE AS DEPENDÊNCIAS

Navegue até o diretório raiz do projeto e instale todos os pacotes necessários, incluindo o `googleapis` para a integração:

npm install
npm install googleapis dotenv
npm install jest supertest --save-dev

2. CONFIGURAÇÃO DO AMBIENTE
Crie um arquivo chamado .env na raiz do projeto (AgendaParticular/). Este arquivo armazenará informações sensíveis.

Copie e cole o seguinte conteúdo no arquivo .env, substituindo os valores pelos seus próprios e adicionando as chaves do Google API:

DB_NAME=seu_nome_de_banco
DB_USER=seu_usuario
DB_PASSWORD=sua_senha
DB_HOST=localhost
DB_PORT=5432
JWT_SECRET=uma_string_secreta_forte_aleatoria

# Configurações para a Integração com Google Calendar API
GOOGLE_CLIENT_ID=COLE_AQUI_SEU_CLIENT_ID_DO_GOOGLE
GOOGLE_CLIENT_SECRET=COLE_AQUI_SUA_CHAVE_SECRETA
GOOGLE_REDIRECT_URI=http://localhost:5000/api/google/callback

# Configurações para o Banco de Dados de Teste (JEST)
TEST_DB_NAME=seu_nome_de_banco_teste
TEST_DB_USER=seu_usuario
TEST_PASSWORD=sua_senha
TEST_DB_HOST=localhost
TEST_DB_PORT=5432

3. SCRIPT DE INICIALIZAÇÃO E TESTES
   Seu package.json possui agora dois comandos importantes. Use-os no terminal:

Comando,Descrição
npm start,Inicia o servidor Node.js.
npm test,Executa os testes de integração e unidade (requer o DB de teste).

4. INICIE O SERVIDOR
   Execute o comando a seguir no terminal para iniciar o backend:
   npm start