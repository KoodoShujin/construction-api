import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../config/db";
import User from "./user.model";
import {
	ProjectAttributes,
	ProjectCreationAttributes,
} from "../@types/interfaces/project.interface";

class Project
	extends Model<ProjectAttributes, ProjectCreationAttributes>
	implements ProjectAttributes
{
	public id!: number;
	public title!: string;
	public description!: string;
	public location!: string;
	public homeownerId!: number;
	public readonly createdAt!: Date;
	public readonly updatedAt!: Date;
}

Project.init(
	{
		id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
		title: { type: DataTypes.STRING, allowNull: false },
		description: { type: DataTypes.TEXT, allowNull: false },
		location: { type: DataTypes.STRING, allowNull: false },
		homeownerId: { type: DataTypes.INTEGER, allowNull: false },
	},
	{
		sequelize,
		tableName: "projects",
		timestamps: true,
	}
);

Project.belongsTo(User, { foreignKey: "homeownerId", as: "homeowner" });
User.hasMany(Project, { foreignKey: "homeownerId", as: "projects" });

export default Project;
