# Should the language model control the next level?

I used Groq for question generation and feedback, with rank thresholds and progression in the Express service. Prisma records attempts in MongoDB.

The backend can test rank transitions independently of model output. Generated feedback still varies, so the app is intended for practice.

## Data flow

```mermaid
flowchart LR
    A["React"] --> B["Express"] --> C["Groq feedback"] --> D["Rank rules"]
```

[Open app](https://ani-interview-vohr.vercel.app/) · [Project guide](../../README.md)
