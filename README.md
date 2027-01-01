![Project banner](docs/showcase/banner.svg)

[![Project checks](https://github.com/Kidrah-kun/Ani-Interview/actions/workflows/checks.yml/badge.svg)](https://github.com/Kidrah-kun/Ani-Interview/actions/workflows/checks.yml)

# Ani-Interview

[Architecture and decisions](docs/showcase/engineering.md) · [Open app](https://ani-interview-vohr.vercel.app/)

<details><summary>Watch the walkthrough</summary>

![Walkthrough](docs/showcase/tour.gif)

</details>

A mock interview app that turns practice sessions into guild challenges. Pick a dungeon, answer interview questions and revisit earlier attempts. The client presents progress through a dashboard, records and a hall of fame.

![Ani-Interview guild entrance with login and sign-up actions](https://raw.githubusercontent.com/Kidrah-kun/Windows_Portfolio/61109ee5e72a15c0d6afb6a55e951befcb5cac28/client/public/projects/anime-interview.png)

## How a session works

| Layer | Responsibility |
| --- | --- |
| [React pages](client/src/pages/) | Choose a challenge and run the interview. |
| [Express routes](server/src/api/) | Handle players, guilds, dungeon sessions and service health. |
| [AI integration](server/src/ai/) and [prompts](server/src/prompts/) | Connect interview logic to Groq. |
| [Prisma schema](server/src/prisma/schema.prisma) | Store players and dungeon attempts in MongoDB. |

The [dungeon routes](server/src/api/dungeon/dungeon.routes.js) combine the [rank progression rules](server/src/guild/rankManager.js) with [question generation](server/src/ai/questionGenerator.js) and [answer evaluation](server/src/ai/evaluator.js). This separates the decision to unlock a challenge from the model’s assessment of an answer.

## Run locally

Use Node.js, npm, a development MongoDB replica set and a Groq API key. Export `DATABASE_URL` and `GROQ_API_KEY` in the server shell before starting. Keep both out of client code. Use a fresh development database for schema synchronization.

```sh
cd server
npm ci
npx prisma db push --schema=src/prisma/schema.prisma
npm run dev
```

Check [API health](http://localhost:3001/api/health). The [client adapter](client/src/api/client.js) currently targets a hosted API. For an entirely local client and server, change `API_BASE` in your working copy to `http://localhost:3001/api`.

In a second terminal, start from the repository root.

```sh
cd client
npm ci
npm run dev
```

Open [localhost:5173](http://localhost:5173). Use fictional answers when testing because AI-backed requests can send interview content to an external provider.
