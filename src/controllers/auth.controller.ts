import { Request, Response } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import User from "../models/user.model";

dotenv.config();

export const register = async (req: Request, res: Response) => {
	try {
		const { name, email, password, role } = req.body;

		// check if user already exists
		const doesUserExist = Boolean(await User.findOne({ where: { email } }));
		if (doesUserExist)
			return res.status(400).json({ message: "Email has already been used" });

		const hashedPassword = await bcrypt.hash(password, 10);

		const user = await User.create({
			name,
			email,
			password: hashedPassword,
			role,
		});

		res.status(201).json({
			message: "User registered successfully",
			user: { id: user.id, email: user.email, role: user.role },
		});
	} catch (err: any) {
		res.status(400).json({ error: err.message });
	}
};

export const login = async (req: Request, res: Response) => {
	try {
		const { email, password } = req.body;

		const user = await User.findOne({ where: { email } });
		if (!user) return res.status(404).json({ message: "User not found" });

		const isMatch = await bcrypt.compare(password, user.password);
		if (!isMatch)
			return res.status(401).json({ message: "Invalid credentials" });

		const token = jwt.sign(
			{ id: user.id, role: user.role },
			(process.env.JWT_SECRET as string) ?? "",
			{ expiresIn: "1d" }
		);

		res.json({ token });
	} catch (err: any) {
		res.status(400).json({ error: err.message });
	}
};
