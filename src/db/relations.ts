import { defineRelations } from "drizzle-orm";
import { profilesTable } from "./schema/profiles";
import { tagsTable } from "./schema/tags";
import { todosTable } from "./schema/todos";
import { todoTagsTable } from "./schema/todoTags";
import { usersTable } from "./schema/users";

export const relations = defineRelations(
	{
		users: usersTable,
		profiles: profilesTable,
		todos: todosTable,
		tags: tagsTable,
		todoTags: todoTagsTable,
	},
	(r) => ({
		users: {
			profile: r.one.profiles({ from: r.users.id, to: r.profiles.userId }),
			todos: r.many.todos(),
		},
		profiles: {
			user: r.one.users({
				from: r.profiles.userId,
				to: r.users.id,
				optional: false,
			}),
		},
		todos: {
			user: r.one.users({
				from: r.todos.userId,
				to: r.users.id,
				optional: false,
			}),
			tags: r.many.tags({
				from: r.todos.id.through(r.todoTags.todoId),
				to: r.tags.id.through(r.todoTags.tagId),
			}),
		},
		tags: {
			todos: r.many.todos(),
		},
	}),
);
