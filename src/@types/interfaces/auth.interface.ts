import { Request } from "express";

export interface JwtPayload {
	id: number;
	role: string;
}

export type AuthRequest = Request & { user?: JwtPayload };
