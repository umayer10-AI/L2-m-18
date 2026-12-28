import express from "express";
import { globalErrorHandler } from "../errors/globalErrorHandler";
import { createUserSchema } from "../modules/user/user.validation";

// The same steps as validateRequest, with a log before and after Zod.
const app = express();
app.use(express.json());

app.post(
	"/",
	async (req, res, next) => {
		console.log("1. before Zod:", req.body);
		const result = await createUserSchema.safeParseAsync(req.body);
		if (!result.success) {
			res.status(400).json({ success: false });
			return;
		}
		req.body = result.data;
		console.log("2. after Zod: ", req.body);
		next();
	},
	(req, res) => {
		console.log("3. controller:", req.body.email);
		res.status(201).json({ success: true });
	},
);
app.use(globalErrorHandler);

const server = app.listen(0, async () => {
	const address = server.address();
	const port = typeof address === "object" ? address?.port : 0;
	const send = async (body: object) => {
		const res = await fetch(`http://localhost:${port}/`, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(body),
		});
		console.log("status:", res.status, "\n");
	};

	await send({ name: "Nadia", age: 25, email: "NADIA@Example.com" });
	await send({ age: 25, email: "nadia@example.com" });
	server.close();
});
