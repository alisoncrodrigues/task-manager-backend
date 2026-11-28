# Task Manager — Backend

API REST para gerenciamento de tarefas, desenvolvida com Node.js, Express e MongoDB.

## Tecnologias utilizadas

- Node.js
- Express
- MongoDB Atlas
- Mongoose
- dotenv
- CORS

## Funcionalidades

O sistema implementa um CRUD completo de tarefas:

- Cadastrar tarefas.
- Listar todas as tarefas.
- Buscar tarefa por ID.
- Atualizar tarefas.
- Excluir tarefas.

## Estrutura do projeto

```text
task-manager-backend/
├── src/
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   │   └── taskController.js
│   ├── models/
│   │   └── Task.js
│   └── routes/
│       └── taskRoutes.js
├── .env.example
├── .gitignore
├── package.json
└── server.js
```

## Como executar o projeto

### 1. Pré-requisitos

- Node.js instalado.
- Conta no MongoDB Atlas ou uma instância MongoDB disponível.

### 2. Clonar o repositório

```bash
git clone https://github.com/SEU-USUARIO/task-manager-backend.git
cd task-manager-backend
```

### 3. Instalar as dependências

```bash
npm install
```

### 4. Configurar as variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
PORT=3000
MONGO_URI=sua_string_de_conexao_mongodb
```

Configure sua própria string de conexão do MongoDB.

### 5. Iniciar o servidor

Modo desenvolvimento:

```bash
npm run dev
```

Modo normal:

```bash
npm start
```

O servidor será iniciado na porta 3000.

## Endpoints da API

| Método | Endpoint | Descrição |
|---|---|---|
| GET | /api/tasks | Listar tarefas |
| GET | /api/tasks/:id | Buscar tarefa |
| POST | /api/tasks | Cadastrar tarefa |
| PUT | /api/tasks/:id | Atualizar tarefa |
| DELETE | /api/tasks/:id | Excluir tarefa |

## Banco de dados

Os registros são armazenados no MongoDB por meio do Mongoose.

## Autor

Desenvolvido como atividade acadêmica de desenvolvimento Full Stack — SENAC.