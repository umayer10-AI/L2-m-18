import type { NextFunction, Request, Response } from "express";
import { z } from "zod";

export const validateRequest = (schema: z.ZodType) => {
	return async (req: Request, res: Response, next: NextFunction) => {
		const result = await schema.safeParseAsync(req.body);
		if (!result.success) {
			res.status(400).json({
				success: false,
				message: result.error.issues[0]?.message ?? "Validation failed",
				error: z.flattenError(result.error),
			});
			return;
		}

		req.body = result.data;
		next();
	};
};
