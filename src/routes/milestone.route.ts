import { Router } from "express";
import {
	createMilestone,
	getMilestonesByProject,
} from "../controllers/milestone.controller";
import { authenticate, checkRole } from "../middlewares/auth.middleware";

const router = Router();

// Homeowners and project managers can create milestones
router.post(
	"/",
	authenticate,
	checkRole(["homeowner", "project_manager"]),
	createMilestone
);

// Any authenticated user can view milestones
router.get("/project/:projectId", authenticate, getMilestonesByProject);

export default router;
