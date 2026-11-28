# :mortar_board: Relatório AdHoc — BD2

Aplicação para gerar **relatórios AdHoc** a partir de um banco de dados
PostgreSQL. O usuário escolhe quais campos quer ver, monta filtros com diferentes
comparadores e gera uma tabela com os resultados (que pode ser exportada).

Projeto final da disciplina de **Banco de Dados 2**.

## :gear: Arquitetura

```
server/   API em Node + Express + Knex (PostgreSQL)
web/      Front-end em React (Create React App + TypeScript)
```

O domínio é esportivo: ligas, times, jogadores e partidas (`league`, `team`,
`player`, `game`). A API recebe os campos e filtros escolhidos e monta a consulta
dinamicamente com o Knex.

## :package: Requisitos

- **Node.js 18+**
- **PostgreSQL** com o banco e as tabelas já criados

## :wrench: Configuração

Na pasta `server`, crie o `.env` a partir do exemplo e preencha as credenciais
do PostgreSQL:

```sh
cd server
cp .env.example .env
```

| Variável | Descrição |
| --- | --- |
| `DB_NAME` | Nome do banco |
| `DB_HOST` | Host (ex.: `127.0.0.1`) |
| `DB_PORT` | Porta (padrão `5432`) |
| `DB_USER` | Usuário |
| `DB_PASSWORD` | Senha |

## :rocket: Execução

Instale as dependências e rode cada parte em um terminal:

```sh
# terminal 1 — API
cd server && npm install && npm start

# terminal 2 — front
cd web && npm install && npm start
```

O front sobe em `http://localhost:3000` e consome a API em
`http://localhost:3333`.

## :bulb: Como usar

1. Selecione os campos que quer no relatório (lista de transferência).
2. Adicione filtros escolhendo campo, comparador (`=`, `>`, `<`, `!=`...) e valor.
3. Clique em **Gerar Relatório** — a tabela aparece e pode ser exportada.
