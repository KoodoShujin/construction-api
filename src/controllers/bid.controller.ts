import { Request, Response } from "express";
import Bid from "../models/bid.model";
import Project from "../models/project.model";
import { AuthRequest } from "../@types/interfaces/auth.interface";

export const submitBid = async (req: AuthRequest, res: Response) => {
	try {
		const { projectId, price, estimatedDuration } = req.body;
		const contractorId = req.user!.id; // from auth middleware

		// Check if project exists
		const project = await Project.findByPk(projectId);
		if (!project) return res.status(404).json({ message: "Project not found" });

		const bid = await Bid.create({
			projectId,
			contractorId,
			price,
			estimatedDuration,
		});

		res.status(201).json({ bid });
	} catch (err: any) {
		res.status(400).json({ error: err.message });
	}
};

// Optional: Get bids for a project
export const getBidsByProject = async (req: Request, res: Response) => {
	try {
		const projectId = Number(req.params.projectId);
		const bids = await Bid.findAll({
			where: { projectId },
			include: ["contractor"],
		});
		res.json({ bids });
	} catch (err: any) {
		res.status(400).json({ error: err.message });
	}
};
