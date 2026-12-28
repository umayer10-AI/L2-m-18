import z from "zod";

const ageSchema = z.int().min(0);
const values = [25, "25", 25.5, -1, 0];

for (const value of values) {
	const result = ageSchema.safeParse(value);
	console.log(
		JSON.stringify(value).padEnd(6),
		result.success ? "pass" : `stopped: ${result.error.issues[0]?.message}`,
	);
}
