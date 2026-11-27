# NestJS Starter Template

A production-ready NestJS 12 + TypeScript starter built on the **service–repository pattern**.

## Features

- **Service–repository architecture**: controllers → services → repository abstractions
- **ESM** (`"type": "module"`), strict TypeScript 6
- Env validation at boot (`@nestjs/config` + `class-validator`)
- Global `ValidationPipe` (whitelist + transform), consistent JSON error filter
- URI API versioning (`/api/v1/...`), Helmet, CORS, graceful shutdown
- Swagger docs at `/docs` (disabled in production)
- Health check at `/health`
- Vitest (unit + e2e), ESLint (flat config) + Prettier
- Multi-stage Dockerfile running as a non-root user

## Getting started

```bash
cp .env.example .env
npm install
npm run start:dev
```

API: `http://localhost:3000/api/v1` · Docs: `http://localhost:3000/docs`

## Scripts

| Script               | Description                    |
| -------------------- | ------------------------------ |
| `npm run start:dev`  | Run in watch mode              |
| `npm run build`      | Compile to `dist/`             |
| `npm run start:prod` | Run the compiled app           |
| `npm test`           | Unit tests                     |
| `npm run test:e2e`   | End-to-end tests               |
| `npm run test:cov`   | Unit tests with coverage       |
| `npm run lint`       | Lint (`lint:fix` to auto-fix)  |
| `npm run typecheck`  | Type-check without emitting    |

## Project structure

```
src/
├── common/              # Shared filters, interfaces (generic Repository<T>)
├── config/              # Typed config + env validation
├── health/              # Health check endpoint
├── modules/
│   └── users/           # Example feature module
│       ├── dto/         # Request/response DTOs
│       ├── entities/    # Domain entities
│       ├── repositories/
│       │   ├── users.repository.ts            # Abstract contract (DI token)
│       │   └── in-memory-users.repository.ts  # Concrete implementation
│       ├── users.controller.ts  # HTTP layer only
│       ├── users.service.ts     # Business logic
│       └── users.module.ts      # Binds contract → implementation
├── app.module.ts
├── setup-app.ts         # Shared bootstrap (used by main + e2e)
└── main.ts
```

## The pattern

- **Controller**: handles HTTP, validates input via DTOs, maps entities to response DTOs.
- **Service**: owns business rules (e.g. unique email) and depends only on the abstract repository.
- **Repository**: an abstract class acting as both contract and DI token. Implementations handle persistence.

To switch storage (TypeORM, Prisma, Mongoose, …), write a new class extending `UsersRepository` and change one line in `users.module.ts`:

```ts
{ provide: UsersRepository, useClass: PrismaUsersRepository }
```

Services and tests stay untouched. Unit tests mock the repository; e2e tests exercise the full stack.

## Adding a feature module

Copy `src/modules/users` as a reference, then register the new module in `app.module.ts`.

## Docker

```bash
docker build -t nestjs-starter .
docker run -p 3000:3000 --env-file .env nestjs-starter
```
