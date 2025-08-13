import { Request, Response } from "express";
import Milestone from "../models/milestone.model";
import Project from "../models/project.model";

// Create milestone (homeowner or project manager only)
export const createMilestone = async (req: Request, res: Response) => {
	try {
		const { projectId, description, status, title } = req.body;

		const project = await Project.findByPk(projectId);
		if (!project) return res.status(404).json({ message: "Project not found" });

		const milestone = await Milestone.create({
			title,
			projectId,
			description,
			status,
		});

		res.status(201).json({ milestone });
	} catch (err: any) {
		res.status(400).json({ error: err.message });
	}
};

// Get milestones for a project
export const getMilestonesByProject = async (req: Request, res: Response) => {
	try {
		const projectId = Number(req.params.projectId);
		const milestones = await Milestone.findAll({ where: { projectId } });
		res.json({ milestones });
	} catch (err: any) {
		res.status(400).json({ error: err.message });
	}
};
