---
title: business-cards
repo: https://github.com/cassiossousa/business-cards
featured: true
category: fullstack
technologies:
  - Vue 3
  - TypeScript
  - Vite
  - Fastify
  - SQLite
  - Vitest
  - ESLint
  - Prettier
summary:
  - Frontend Vue 3 + TypeScript com Vite e Vue Router
  - API Fastify + TypeScript com persistência em SQLite (better-sqlite3)
  - Temas claro, escuro e do sistema persistidos no localStorage
  - "Arquitetura em camadas: UI/HTTP, service (validação), repository (SQL)"
highlights:
  - Separação em camadas service/repository com testes HTTP via `inject` do Fastify
  - Thresholds de cobertura de 70% por arquivo aplicados pelo Vitest na CI
  - Conventional Commits + commitlint, ESLint, Prettier e git hooks via Husky
---

[English](README.md) | [Português (pt-BR)](README.pt-BR.md)

# Business Cards

Crie e imprima cartões de visita.

A entrega atual é uma base full-stack funcional: é possível criar, listar e
excluir projetos de cartão com nome, usando um frontend em Vue, uma API em
Fastify e persistência em SQLite. A interface oferece temas claro, escuro e do
sistema no cabeçalho; a escolha fica salva localmente e o padrão segue a
configuração do seu sistema operacional.

## Pré-requisitos

- Node.js 24 (a versão usada para gerar o lockfile). A versão principal está
  fixada no `.nvmrc` (rode `nvm use` se você usa nvm), o CI instala essa mesma
  versão, e o npm exige o intervalo definido em `engines` (`engine-strict` no
  `.npmrc`).

## Configuração do editor

O repositório traz configurações de `.vscode/` que apontam o VSCode para o
TypeScript do workspace e recomendam as extensões necessárias (Vue - Official,
ESLint, Prettier). Na primeira abertura, instale as extensões recomendadas e
aceite o prompt para usar a versão do TypeScript do workspace — a extensão
Vue - Official precisa dela para resolver imports `.vue` em arquivos `.ts`.

## Como começar

```bash
npm install
npm run dev
```

Isso sobe os dois workspaces juntos:

- Web (dev server Vite): http://localhost:5173
- API (Fastify): http://localhost:8787

A API guarda os dados em `apps/api/data/business-cards.db` (criado na primeira
execução; ignorado pelo Git).

## Comandos

Rode da raiz do repositório:

| Comando                  | O que faz                                  |
| ------------------------ | ------------------------------------------ |
| `npm run dev`            | Sobe os dev servers da API e da web juntos |
| `npm run dev:api`        | Sobe apenas a API                          |
| `npm run dev:web`        | Sobe apenas o dev server da web            |
| `npm test`               | Roda os testes com limites de cobertura    |
| `npm run test:watch`     | Roda os testes em modo watch               |
| `npm run tsc`            | Checa tipos em todos os workspaces         |
| `npm run lint`           | Lint do repositório com ESLint             |
| `npm run prettier:check` | Verifica a formatação com Prettier         |
| `npm run prettier`       | Formata o repositório com Prettier         |
| `npm run build`          | Build de produção de todos os workspaces   |

## Cobertura de testes

`npm test` roda o Vitest com cobertura nos dois workspaces e exige no mínimo
70% de linhas, branches, funções e statements **por arquivo de origem** — um
arquivo sem teste quebra a execução em vez de se esconder no total combinado.
Arquivos sem comportamento de runtime testável são isentos: os entry points de
processo e bootstrap (`apps/api/src/server.ts`, `apps/web/src/main.ts`) e o
módulo só de tipos `apps/web/src/api/types.ts`.

## Git hooks

`npm install` ativa os Git hooks via Husky (script `prepare`):

- **pre-commit** roda o lint-staged: ESLint (`--fix`) e Prettier (`--write`)
  nos arquivos staged, re-adicionando correções automaticamente.
- **commit-msg** valida a mensagem de commit com o commitlint.

## Mensagens de commit

As mensagens seguem a especificação
[Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add project deletion
fix: align the create button with the input field
```

Os tipos permitidos incluem `feat`, `fix`, `docs`, `style`, `refactor`,
`test`, `build`, `ci`, `chore` e `revert`.

## Integração contínua

`.github/workflows/ci.yml` roda em todo push para `main` e em todo pull
request. Ele instala as dependências com `npm ci` e executa as mesmas
verificações do fluxo local: testes, checagem de tipos, lint, verificação de
formatação e build.

## Configuração

Os dois apps rodam com padrões locais sensatos e não precisam de segredos.
Para sobrescrever, copie os arquivos de exemplo e ajuste:

- `apps/api/.env.example` → `apps/api/.env` — `PORT`, `HOST`,
  `DATABASE_PATH`, `CORS_ORIGIN`
- `apps/web/.env.example` → `apps/web/.env` — `VITE_API_ORIGIN` (a origem que
  o frontend chama)

`CORS_ORIGIN` precisa corresponder à origem de onde o frontend é servido; o
padrão cobre os dev servers locais.

## Estrutura

```
apps/
  api/    Fastify + TypeScript + SQLite (better-sqlite3)
    src/
      app.ts                      Fábrica do app (rotas, mapeamento de erros, CORS)
      server.ts                   Entry point do processo (listen, shutdown)
      db/database.ts              Conexão + executor de migrações
      modules/card-project/       Rotas, service (validação), repository (SQL)
    tests/                        Testes de service, repository, migração e HTTP
  web/    Vue 3 + TypeScript + Vite + Vue Router
    src/
      api/                        Cliente da API e tipos do contrato de resposta
      components/                 AppButton, AppInput, AppSelect, AppNavbar
      pages/projects/ProjectListPage  UI de projetos (criar, listar, excluir)
      router/                     Rotas: / redireciona para /projects
      theme/                      Tema claro/escuro/sistema (controle no header)
```

A organização em camadas é UI / HTTP → service (casos de uso + validação) →
repository (SQL). Os testes de integração HTTP usam o `inject` do Fastify (sem
porta); os testes de frontend mockam a fronteira da API e não precisam de
backend.

## Limitações atuais

- Os projetos têm apenas nome; ainda não há editor de cartão, catálogo de
  templates nem suporte a impressão/exportação.
- Não há contas de usuário; todos os projetos ficam locais no arquivo de
  banco de dados.
- A API foi pensada para desenvolvimento local; não há configuração de
  deploy.
