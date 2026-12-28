import z from "zod";

// zod.dev > Defining schemas > URLs
const websiteSchema = z.url({ error: "website must be a full URL" });

for (const value of ["https://example.com", "example.com"]) {
	const result = websiteSchema.safeParse(value);
	console.log(value, result.success ? "pass" : result.error.issues[0]?.message);
}
