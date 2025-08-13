import express, { Request, Response } from "express";
import cors from "cors";
import dotenv from "dotenv";

// configure environment variables
dotenv.config();

// factory
const bootstrap = () => {
	// instantiate an express app
	const app = express();

	// use global middlewares
	app.use(express.json());
	app.use(cors());

	const port = process.env.PORT || 3001;

	// listening on a port
	app.listen(port, () => {
		console.log(`Server running on port ${port}`);
	});
};

bootstrap();
