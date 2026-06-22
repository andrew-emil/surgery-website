import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { userRepo } from "../config/repositories.js";

const SECRET_KEY = process.env.JWT_SECRET as string;

export const authMiddleware = async (
	req: Request,
	res: Response,
	next: NextFunction
) => {
	const token = req.cookies?.ACCESS_TOKEN || req.headers.authorization?.split(" ")[1];

	if (!token) throw Error("Unauthorized");

	try {
		const decoded = jwt.verify(token as string, SECRET_KEY) as any;

		const dbUser = await userRepo.findOne({
			where: { id: decoded.id },
			relations: ["role"]
		});

		if (!dbUser || dbUser.token_version !== decoded.tokenVersion) {
			throw Error("Token revoked or invalid");
		}

		decoded.userRole = dbUser.role?.name || null;
		(req as any).user = decoded;
		next();
	} catch (error) {
		res.status(401).send("Invalid or expired token");
	}
};

export const authUser = (allowedRoles: string[]) => {
	return async (req: Request, res: Response, next: NextFunction) => {
		const roleSet = new Set(allowedRoles);
		if (!roleSet.has(req.user.userRole)) {
			throw Error("unauthorized");
		}
		next();
	};
};
