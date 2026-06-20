<div align="center">

# 🧰 Boilerplate for X

**Copy-paste starters to skip the boring setup.**

A collection of ready-to-fork boilerplate files to get started with your next project.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](#-contributing)

</div>

---

## 📦 What's Inside

Each top-level folder is a self-contained starter. Grab the one you need and go.

| Starter | Stack | Use it when |
| --- | --- | --- |
| [`middy-dynamodb`](./middy-dynamodb) | Serverless Node.js (ESM), Middy middleware, AWS SAM (`template.yaml`), Lambda `nodejs20.x`, DynamoDB | You want a lightweight serverless CRUD API on AWS Lambda + DynamoDB with Middy. |
| [`nextjs-koajs-dynamodb`](./nextjs-koajs-dynamodb) | Next.js 14 + Chakra UI frontend, Koa.js backend with AWS DynamoDB SDK, Docker Compose | You want a full-stack app with a Next.js UI and a Koa API backed by DynamoDB, containerized. |
| [`node-express-postgres`](./node-express-postgres) | Express + TypeScript, PostgreSQL via Knex, JWT/Passport auth, Swagger, OpenTelemetry, Jest | You need a batteries-included REST API on Postgres with auth, migrations, observability, and tests. |
| [`node-express-postgres-typeorm`](./node-express-postgres-typeorm) | Express + TypeScript, PostgreSQL via TypeORM, JWT/Passport auth, Docker Compose | You prefer TypeORM (entities + migrations) over Knex for your Postgres REST API. |
| [`react-vite-ant`](./react-vite-ant) | React 19 + Vite + TypeScript, Ant Design, Tailwind CSS, React Router | You want a React SPA scaffold using Ant Design components. |
| [`react-vite-shadcn`](./react-vite-shadcn) | React 19 + Vite + TypeScript, shadcn/ui (Radix), Tailwind CSS, TanStack Query, React Router, i18next, auth flow | You want a React SPA scaffold with shadcn/ui and built-in authentication & user management. |

---

## 🚀 Usage

Pick a starter and copy just that folder into a new project.

Using [degit](https://github.com/Rich-Harris/degit) (no git history):

```bash
# replace <starter> with one of the folder names above
npx degit parvez-ahammed/boilerplate-for-x/<starter> my-app
cd my-app
```

Or clone the whole repo and copy the folder you want:

```bash
git clone https://github.com/parvez-ahammed/boilerplate-for-x.git
cp -r boilerplate-for-x/<starter> my-app
cd my-app
```

Then follow the README inside that starter (where present) for install and run instructions — most Node starters use `npm install` followed by the scripts defined in their `package.json`.

---

## 🤝 Contributing

PRs are welcome! If you have a clean, reusable starter to add — or an improvement to an existing one — open an issue or send a pull request.

---

## 📄 License

[MIT](./LICENSE) © 2026 Parvez Ahammed
