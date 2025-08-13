import { Router } from "express";
import { submitBid, getBidsByProject } from "../controllers/bid.controller";
import { authenticate, checkRole } from "../middlewares/auth.middleware";

const router = Router();

// Only contractors can submit a bid
router.post("/", authenticate, checkRole(["contractor"]), submitBid);

// Any authenticated user can view bids for a project
router.get("/project/:projectId", authenticate, getBidsByProject);

export default router;
