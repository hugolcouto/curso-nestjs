# Task Management API (NestJS)

Projeto desenvolvido durante o curso [NestJS Zero to Hero](https://www.udemy.com/course/nestjs-zero-to-hero/), com foco em boas praticas de arquitetura backend usando NestJS e TypeScript.

## Objetivo

Construir uma API REST para gerenciamento de tarefas, aplicando conceitos como:

- Modulos, controllers e providers no NestJS
- Validacao de dados e pipes
- Persistencia com banco de dados
- Autenticacao e autorizacao
- Testes automatizados (unitarios e e2e)

## Estado atual

No momento, este repositorio esta na estrutura inicial do NestJS e possui um endpoint basico:

- `GET /` retorna `Hello World!`

## Tecnologias

- Node.js
- TypeScript
- NestJS
- Jest
- ESLint + Prettier

## Requisitos

- Node.js 18+ (recomendado)
- npm 9+ (ou versao compativel)

## Instalacao

```bash
npm install
```

## Executando o projeto

```bash
# modo desenvolvimento
npm run start:dev

# modo padrao
npm run start

# modo producao (apos build)
npm run build
npm run start:prod
```

Aplicacao disponivel por padrao em `http://localhost:3000`.

## Scripts uteis

```bash
# lint
npm run lint

# formatacao
npm run format

# testes unitarios
npm run test

# testes end-to-end
npm run test:e2e

# cobertura de testes
npm run test:cov
```

## Estrutura basica

```text
src/
  app.controller.ts
  app.service.ts
  app.module.ts
  main.ts
test/
  app.e2e-spec.ts
```

## Proximos passos (curso)

- Criar modulo de tarefas
- Implementar CRUD de tarefas
- Adicionar validacoes de entrada
- Integrar banco de dados
- Implementar autenticacao com JWT
- Proteger rotas por usuario

## Referencias

- [Curso NestJS Zero to Hero](https://www.udemy.com/course/nestjs-zero-to-hero/)
- [Documentacao oficial do NestJS](https://docs.nestjs.com)

## Licenca

Uso educacional para estudos do curso.
