import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config();

const SequelizeConfig = new Sequelize(
	process.env.DB_NAME as string,
	process.env.DB_USER as string,
	process.env.DB_PASSWORD as string,
	{
		logging: false,
		dialect: "postgres",
		host: process.env.DB_HOST,
		port: process.env.DB_PORT ? Number(process.env.DB_PORT) : undefined,

		dialectOptions: {
			ssl: {
				require: true,
				rejectUnauthorized: false,
			},
		},
	}
);

export default SequelizeConfig;
