# L2B8 Taskflow Starter

Level 2 Batch 8, Mission 4, Module 18. ভিডিও **18-3 (Meet the Starter Pack & Bun)** থেকে শুরু।

এটা আমাদের Taskflow project-এর starter pack: Express 5, TypeScript আর Bun দিয়ে সাজানো একটা পরিষ্কার server। এখনো এতে database বা Drizzle নেই। পুরো Mission 4 জুড়ে আমরা এই project-টাই একটু একটু করে বড় করব।

## এতে কী আছে

- Express 5 server, `GET /` এ একটা root route
- `src/config/env.ts`: `.env` থেকে `PORT` পড়ে
- TypeScript (`tsconfig.json`) আর `tsx` দিয়ে dev server
- `.env.example` আর `.gitignore`

## চালানোর ধাপ

Bun না থাকলে আগে [bun.sh](https://bun.sh) থেকে install করুন, তারপর `bun --version` দিয়ে দেখে নিন।

```bash
git clone https://github.com/Apollo-Level2-Web-Dev/L2B8-taskflow-starter.git
cd L2B8-taskflow-starter
cp .env.example .env        # Windows PowerShell-এ: Copy-Item .env.example .env
bun install
bun run dev
```

Browser-এ <http://localhost:9000> খুললে এই JSON দেখতে পাবেন:

```json
{ "success": true, "message": "This is root route", "author": "PH" }
```

## কোন ভিডিওতে কী হবে

| ভিডিও     | এই project-এ যা হবে                                      |
| --------- | ------------------------------------------------------- |
| 18-3      | starter pack খোলা, `bun install`, প্রথম run               |
| 18-4      | Biome যোগ করা (format ও lint)                            |
| 18-5      | async refresher (আলাদা playground file)                   |
| 18-6 থেকে | Drizzle install, database connection, schema, migration |

18-11 এর শেষে project যেমন দাঁড়ায়, সেটা দেখতে চাইলে: [L2B8-taskflow-module-18-finished](https://github.com/Apollo-Level2-Web-Dev/L2B8-taskflow-module-18-finished)
