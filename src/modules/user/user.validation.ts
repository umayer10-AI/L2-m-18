import { z } from "zod";

export const createUserSchema = z.object({
	name: z
		.string({ error: "name must be text, 1–255 characters" })
		.trim()
		.min(1, { error: "name must be text, 1–255 characters" })
		.max(255, { error: "name must be text, 1–255 characters" }),
	age: z
		.int({ error: "age must be a whole number, 0 or more" })
		.min(0, { error: "age must be a whole number, 0 or more" }),
	email: z
		.email({ error: "email is not valid" })
		.max(255, { error: "email is not valid" })
		.toLowerCase(),
});

export const updateUserSchema = createUserSchema
	.exactPartial()
	.refine((data) => Object.keys(data).length > 0, {
		error: "Send at least one field to update",
	});

export type CreateUserInputType = z.infer<typeof createUserSchema>;
export type UpdateUserInputType = z.infer<typeof updateUserSchema>;
