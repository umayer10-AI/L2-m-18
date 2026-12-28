import {
	boolean,
	index,
	integer,
	pgEnum,
	pgTable,
	text,
	timestamp,
	varchar,
} from "drizzle-orm/pg-core";
import { usersTable } from "./users";

export const priorityEnum = pgEnum("todo_priority", ["low", "medium", "high"]);

export const todosTable = pgTable(
	"todos",
	{
		id: integer().primaryKey().generatedAlwaysAsIdentity(),
		userId: integer("user_id")
			.notNull()
			.references(() => usersTable.id, { onDelete: "cascade" }),
		title: varchar({ length: 255 }).notNull(),
		description: text(),
		isDone: boolean("is_done").notNull().default(false),
		priority: priorityEnum().notNull().default("medium"),
		dueDate: timestamp("due_date", { withTimezone: true }),
		createdAt: timestamp("created_at", { withTimezone: true })
			.notNull()
			.defaultNow(),
	},
	(t) => [index("todos_user_id_idx").on(t.userId)],
);

export type Todo = typeof todosTable.$inferSelect;
export type NewTodo = typeof todosTable.$inferInsert;
export type TodoPriority = (typeof priorityEnum.enumValues)[number];
