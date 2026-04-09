# Task Management API (NestJS)

Project developed during the [NestJS Zero to Hero](https://www.udemy.com/course/nestjs-zero-to-hero/) course, focused on backend architecture best practices using NestJS and TypeScript.

## Goal

Build a REST API for task management, applying concepts such as:

- Modules, controllers, and providers in NestJS
- Data validation and pipes
- Database persistence
- Authentication and authorization
- Automated tests (unit and e2e)

## Current State

At the moment, this repository is in the initial NestJS structure and has a basic endpoint:

- `GET /` returns `Hello World!`

## Technologies

- Node.js
- TypeScript
- NestJS
- Jest
- ESLint + Prettier

## Requirements

- Node.js 18+ (recommended)
- npm 9+ (or a compatible version)

## Installation

```bash
npm install
```

## Running the Project

```bash
# development mode
npm run start:dev

# standard mode
npm run start

# production mode (after build)
npm run build
npm run start:prod
```

The application is available by default at `http://localhost:3000`.

## Useful Scripts

```bash
# lint
npm run lint

# formatting
npm run format

# unit tests
npm run test

# end-to-end tests
npm run test:e2e

# test coverage
npm run test:cov
```

## Basic Structure

```text
src/
  app.controller.ts
  app.service.ts
  app.module.ts
  main.ts
test/
  app.e2e-spec.ts
```

## Next Steps (Course)

- Create a tasks module
- Implement task CRUD
- Add input validations
- Integrate a database
- Implement JWT authentication
- Protect routes per user

## References

- [Curso NestJS Zero to Hero](https://www.udemy.com/course/nestjs-zero-to-hero/)
- [Official NestJS documentation](https://docs.nestjs.com)

## License

Educational use for course studies.
