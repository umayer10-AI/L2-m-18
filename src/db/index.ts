import { drizzle } from "drizzle-orm/node-postgres";
import { env } from "../config/env";

export const db = drizzle({
	connection: { connectionString: env.DATABASE_URL },
	logger: true,
});
