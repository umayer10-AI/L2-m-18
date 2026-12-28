import type { NextFunction, Request, Response } from "express";

const getStatusCode = (err: unknown): number => {
	if (typeof err === "object" && err !== null) {
		const raw =
			("status" in err && typeof err.status === "number"
				? err.status
				: undefined) ??
			("statusCode" in err && typeof err.statusCode === "number"
				? err.statusCode
				: undefined);
		if (raw !== undefined && raw >= 400 && raw < 600) {
			return raw;
		}
	}
	return 500;
};

export const globalErrorHandler = (
	err: unknown,
	_req: Request,
	res: Response,
	next: NextFunction,
) => {
	if (res.headersSent) {
		next(err);
		return;
	}

	console.error(err instanceof Error ? err.stack : err);

	const statusCode = getStatusCode(err);
	const message =
		err instanceof Error && err.message ? err.message : "Internal Server Error";

	res.status(statusCode).json({
		success: false,
		message,
	});
};
