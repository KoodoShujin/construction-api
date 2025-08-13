import { Request, Response, NextFunction } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";
import dotenv from "dotenv";
import { AuthRequest } from "../@types/interfaces/auth.interface";

dotenv.config();

export const authenticate = (
	req: AuthRequest,
	res: Response,
	next: NextFunction
) => {
	const authHeader = req.headers.authorization;

	if (!authHeader?.startsWith("Bearer ")) {
		return res.status(401).json({ message: "No token provided" });
	}

	const token = authHeader.split(" ")[1];
	jwt.verify(token, process.env.JWT_SECRET as string, (err, decoded) => {
		if (err) return res.status(403).json({ message: "Invalid token" });

		req.user = decoded as any;
		next();
	});
};

export const checkRole = (roles: string[]) => {
	return (req: AuthRequest, res: Response, next: NextFunction) => {
		if (req.user) {
			if (!roles.includes(req.user?.role)) {
				return res.status(403).json({ message: "Forbidden" });
			}
		} else {
			return res.status(403).json({ message: "Forbidden" });
		}

		next();
	};
};
