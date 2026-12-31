import { integer, pgTable, varchar } from "drizzle-orm/pg-core";

export const tagsTable = pgTable("tags", {
	id: integer().primaryKey().generatedAlwaysAsIdentity(),
	name: varchar({ length: 50 }).notNull().unique(),
});

export type Tag = typeof tagsTable.$inferSelect;
export type NewTag = typeof tagsTable.$inferInsert;
