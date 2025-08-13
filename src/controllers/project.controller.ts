import { Request, Response } from "express";
import Project from "../models/project.model";
import { AuthRequest } from "../@types/interfaces/auth.interface";

// Create Project (homeowner only)
export const createProject = async (req: AuthRequest, res: Response) => {
	try {
		const { title, description, location } = req.body;
		const homeownerId = req.user!.id; // from authenticate middleware

		const project = await Project.create({
			title,
			description,
			location,
			homeownerId,
		});

		res.status(201).json({ project });
	} catch (err: any) {
		res.status(400).json({ error: err.message });
	}
};

// Get Project by ID
export const getProjectById = async (req: Request, res: Response) => {
	try {
		const project = await Project.findByPk(req.params.id, {
			include: ["bids", "milestones"], // Sequelize associations
		});
		if (!project) return res.status(404).json({ message: "Project not found" });
		res.json({ project });
	} catch (err: any) {
		res.status(400).json({ error: err.message });
	}
};
