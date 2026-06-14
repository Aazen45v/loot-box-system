# loot-box-system

A TypeScript + Express backend API boilerplate.

## Requirements

- Node.js 22+

## Getting started

```bash
npm install
cp .env.example .env
npm run dev
```

## Scripts

- `npm run dev` — run the server in development mode with auto-reload
- `npm run build` — compile TypeScript to `dist/`
- `npm start` — run the compiled server from `dist/`
- `npm test` — run the test suite
- `npm run lint` — lint the source and test files

## Project structure

```
src/
  config/      environment configuration
  routes/      Express route handlers
  app.ts       Express app factory
  index.ts     server entry point
tests/         Jest + Supertest tests
```
