# 🏆 Champions League API

![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-404D59?style=for-the-badge)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)

Uma API RESTful desenvolvida para gerenciar jogadores e clubes de futebol da Champions League. Construída com **Node.js**, **Express** e **TypeScript**, este projeto serve como um exemplo prático de uma arquitetura baseada em camadas (Controllers, Services e Repositories).

Este projeto foi desenvolvido durante as aulas da **[DIO (Digital Innovation One)](https://www.dio.me/)** ministradas pelo instrutor **Felipão**.

🔗 **Link do Repositório Oficial:** [API-da-Champions-League-com-Node.js-e-Express](https://github.com/MariaAlineMees/API-da-Champions-League-com-Node.js-e-Express.git)

---

## 🚀 Funcionalidades

- **Gerenciamento de Jogadores**: Funcionalidades completas para criar, listar, buscar por ID, atualizar estatísticas e remover jogadores.
- **Listagem de Clubes**: Obtenha uma lista de clubes a partir de uma base de dados estática em JSON.
- **Estrutura Organizada**: Padrão de projeto focado em manutenibilidade e separação de responsabilidades.
- **Tipagem Estática**: Código robusto e livre de erros inesperados de tipagem graças ao uso do TypeScript.

## 🛠️ Pré-requisitos

Antes de começar, certifique-se de ter as seguintes ferramentas instaladas em sua máquina:
- [Node.js](https://nodejs.org/en/) (v18 ou superior recomendado)
- [npm](https://www.npmjs.com/) (gerenciador de pacotes padrão do Node.js)

## ⚙️ Instalação e Execução

1. **Clone o repositório:**
```bash
git clone https://github.com/MariaAlineMees/API-da-Champions-League-com-Node.js-e-Express.git
```

2. **Acesse a pasta do projeto:**
```bash
cd API-da-Champions-League-com-Node.js-e-Express
```

3. **Instale as dependências:**
```bash
npm install
```

4. **Inicie o servidor de desenvolvimento:**

Crie um arquivo chamado .env na raiz do projeto e adicione a porta na qual o servidor deve rodar, ex: PORT=3333 

- Com **auto-reload** (o servidor reinicia a cada alteração salva):
```bash
npm run start:watch
```
- Inicialização simples:
```bash
npm run start:dev
```

---

## 📡 Endpoints da API

> **Nota:** Todos os endpoints são prefixados com a base da API configurada no arquivo `routes.ts`.

---


### ⚽ Jogadores (`/players`)

| Método | Rota | Descrição |
|---|---|---|
| `GET` | `/players` | Retorna uma lista de todos os jogadores cadastrados. |
| `GET` | `/players/:id` | Retorna um jogador específico pelo seu ID. |
| `POST` | `/players` | Cria e cadastra um novo jogador. |
| `PATCH` | `/players/:id` | Atualiza as estatísticas de um jogador existente. |
| `DELETE`| `/players/:id` | Deleta um jogador a partir de seu ID. |

<details>
<summary><b>Exemplos de Payload (POST e PATCH)</b></summary>
<br>

**POST `/players`** (Criando um jogador):
```json
{
  "id": 22,
  "name": "Endrick",
  "club": "Real Madrid",
  "nationality": "Brazil",
  "position": "Forward",
  "statistics": { "Overall": 80, "Pace": 88, "Shooting": 79, "Passing": 70, "Dribbling": 85, "Defending": 30, "Physical": 72 }
}
```

**PATCH `/players/:id`** (Atualizando apenas as estatísticas de um jogador):
```json
{
  "Overall": 92,
  "Shooting": 94
}
```
</details>

---

### 🏟️ Clubes (`/clubs`)

| Método | Rota | Descrição |
|---|---|---|
| `GET` | `/clubs` | Retorna uma lista com todos os clubes extraídos do arquivo estático (JSON). |

---

## ✒️ Autoria

Projeto desenvolvido por **Maria Aline Mees**.  
*Inspirado pelo Bootcamp da Digital Innovation One (DIO) e pelo instrutor Felipão.*