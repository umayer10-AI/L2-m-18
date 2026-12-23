import { db } from "./db/index";

const main = async () => {
  try {
    const result = await db.execute<{ now: Date }>("select now()");

    console.log("Database connected successfully!");
    console.log(result.rows);
  } catch (error) {
    console.error("Database connection failed:", error);
    process.exitCode = 1;
  } finally {
    await db.$client.end();
  }
};

main();
