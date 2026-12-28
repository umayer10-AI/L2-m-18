import z from "zod";

const personSchema = z.object({
	name: z.string().trim().min(1),
	age: z.int().min(0),
});
const loose = personSchema.partial();
const strict = personSchema.exactPartial();

const bodies = [{}, { age: 26 }, { age: undefined }, { name: "" }];

for (const body of bodies) {
	console.log(body, {
		partial: loose.safeParse(body).success,
		exactPartial: strict.safeParse(body).success,
	});
}
