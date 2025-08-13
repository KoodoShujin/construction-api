import { Router } from "express";

import { authenticate, checkRole } from "../middlewares/auth.middleware";
import {
	createProject,
	getProjectById,
} from "../controllers/project.controller";

const router = Router();

// Only homeowners can create a project
router.post("/", authenticate, checkRole(["homeowner"]), createProject);

// Any authenticated user can view a project, but you could restrict by role if needed
router.get("/:id", authenticate, getProjectById);

export default router;
