# API de Podcasts (TypeScript - Sem Framework)

Esta é uma API simples desenvolvida em **TypeScript** que **não utiliza nenhum framework**.  
Ela lê dados de um arquivo JSON e disponibiliza dois endpoints para acesso a essas informações.

## Endpoints

### 1. `GET /api/list`
Retorna a lista completa de podcasts contida no arquivo JSON.

---

### 2. `GET /api/filteredEpisodes`
Retorna apenas o podcast cujo **nome** é informado via **Query Parameter**.

**Parâmetro de consulta (Query Param):**
- `p` → Nome do podcast.

**Exemplo de requisição:**
GET /api/filteredEpisodes?p=flow

---

## Como Utilizar

**Clonar o repositório**

```bash
git clone https://github.com/guiisbarbosa/podcast-manager-node-ts-api-without-framework.git
cd podcast-manager-node-ts-api-without-framework
```
**Instalar as dependências**

```bash
npm install
```
**Configurar a porta (opcional)**

A porta padrão é 3333.
Para alterar, edite o arquivo .env:

**Iniciar a aplicação em modo de observação**

```bash
npm run start:watch
```
### Acessar os endpoints

Use softwares como Postman ou Insomnia para testar, utilizando as rotas mencionadas anteriormente.

---

### Observações

Esta API foi construída do zero, sem o uso de frameworks como Express ou Fastify, utilizando apenas módulos nativos do Node.js.

É necessário ter o Node.js instalado na máquina.

---

### Tecnologias Utilizadas

Node.js (módulos nativos)

TypeScript