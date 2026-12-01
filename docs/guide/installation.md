# Installation

## Requirements

- Node.js >= 18
- Prisma 7 (`prisma@7`, `@prisma/client@7`) if you use the generator
- TypeScript >= 5.0
- `graphql` >= 16

## Install

```bash
# npm
npm install type-prisma-gql graphql

# pnpm
pnpm add type-prisma-gql graphql

# yarn
yarn add type-prisma-gql graphql
```

> **Prisma version:** type-prisma-gql supports **Prisma 7** (tested with 7.10.1). Prisma 8 is not supported yet. While Prisma 8 is in release candidate, npm's `latest` tag for the `prisma` CLI points at the 8.0 RC, so pin Prisma 7 explicitly:
>
> ```bash
> npm install @prisma/client@7
> npm install -D prisma@7
> ```

## TypeScript config

Enable decorators in your `tsconfig.json`:

```json
{
  "compilerOptions": {
    "experimentalDecorators": true,
    "target": "ES2020",
    "module": "CommonJS"
  }
}
```

## Optional: Validation

If you want input validation, install `class-validator`:

```bash
npm install class-validator
```

See the [Validation guide](/guide/validation) for usage.

## Optional: GraphQL Scalars

For custom scalar types (DateTime, JSON, etc.):

```bash
npm install graphql-scalars
```
