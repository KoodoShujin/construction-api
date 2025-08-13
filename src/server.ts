import express, { Request, Response } from "express";
import cors from "cors";
import dotenv from "dotenv";

// import models
import "./models/index";
import SequelizeConfig from "./config/db";
import helmet from "helmet";
import morgan from "morgan";

// import routes
import authRoutes from "./routes/auth.routes";
import projectRoutes from "./routes/project.routes";
import bidRoutes from "./routes/bid.routes";
import milestoneRoutes from "./routes/milestone.route";

// constants
import {
	AUTH_BASE_ROUTE,
	BID_BASE_ROUTE,
	MILESTONE_BASE_ROUTE,
	PROJECT_BASE_ROUTE,
} from "./shared/constant/server.constant";

// configure environment variables
dotenv.config();

// factory
async function bootstrap() {
	// instantiate an express app
	const app = express();

	// use global middlewares
	app.use(helmet());
	app.use(cors());
	app.use(morgan("dev"));
	app.use(express.json());

	// handle requests
	app.use(AUTH_BASE_ROUTE, authRoutes);
	app.use(PROJECT_BASE_ROUTE, projectRoutes);
	app.use(BID_BASE_ROUTE, bidRoutes);
	app.use(MILESTONE_BASE_ROUTE, milestoneRoutes);

	try {
		// sync db
		await SequelizeConfig.sync();

		const port = process.env.PORT || 3000;

		// listening on a port
		app.listen(port, () => {
			console.log(`Server running on port ${port}`);
		});
	} catch (err) {
		console.error("DB connection error:", err);
	}
}

bootstrap();
