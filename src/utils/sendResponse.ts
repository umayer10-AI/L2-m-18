import type { Response } from "express";

type TResponse<T> = {
	statusCode: number;
	success: boolean;
	message: string;
	data?: T;
	// biome-ignore lint: Can be any type, as it can be an object or a string
	error?: any;
};

export const sendResponse = <T>(res: Response, data: TResponse<T>) => {
	res.status(data.statusCode).json({
		success: data.success,
		message: data.message,
		data: data.data,
		error: data.error,
	});
};
