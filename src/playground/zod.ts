import { z } from "zod";
import {
	createUserSchema,
	updateUserSchema,
} from "../modules/user/user.validation";

const nameSchema = z.string().trim().min(1);
console.log(nameSchema.parse("  Mira  "));
const result = nameSchema.safeParse(123);
if (!result.success) console.log(result.error.issues);
console.log("Still running");

for (const body of [
	{ name: " ", age: -5, email: "abc" },
	{ name: "  Mira  ", age: 22, email: "MIRA@example.com" },
]) {
	const parsed = createUserSchema.safeParse(body);
	if (parsed.success) console.log(parsed.data);
	else
		console.log(parsed.error.issues[0]?.message, z.flattenError(parsed.error));
}

for (const body of [{}, { age: 0 }, { age: undefined }, { age: "22" }]) {
	const patch = updateUserSchema.safeParse(body);
	console.log(body, patch.success ? patch.data : z.flattenError(patch.error));
}
