import { app } from "./app";
import { env } from "./config/env";

const bootstrap = async () => {
	app.listen(env.PORT, (err) => {
		if (err) {
			console.error("Failed to start server:", err);
			process.exit(1);
		}
		console.log(`Server running on http://localhost:${env.PORT}`);
	});
};

bootstrap();
