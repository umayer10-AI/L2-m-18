import { integer, pgTable, primaryKey } from "drizzle-orm/pg-core";
import { tagsTable } from "./tags";
import { todosTable } from "./todos";

export const todoTagsTable = pgTable(
	"todo_tags",
	{
		todoId: integer("todo_id")
			.notNull()
			.references(() => todosTable.id, { onDelete: "cascade" }),
		tagId: integer("tag_id")
			.notNull()
			.references(() => tagsTable.id, { onDelete: "cascade" }),
	},
	(t) => [primaryKey({ columns: [t.todoId, t.tagId] })],
);

export type TodoTag = typeof todoTagsTable.$inferSelect;
export type NewTodoTag = typeof todoTagsTable.$inferInsert;
