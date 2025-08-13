import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../config/db";
import Project from "./project.model";

interface MilestoneAttributes {
	id: number;
	title: string;
	description: string;
	status: "pending" | "in_progress" | "completed";
	projectId: number;
	createdAt?: Date;
	updatedAt?: Date;
}

interface MilestoneCreationAttributes
	extends Optional<MilestoneAttributes, "id"> {}

class Milestone
	extends Model<MilestoneAttributes, MilestoneCreationAttributes>
	implements MilestoneAttributes
{
	public id!: number;
	public title!: string;
	public description!: string;
	public status!: "pending" | "in_progress" | "completed";
	public projectId!: number;
	public readonly createdAt!: Date;
	public readonly updatedAt!: Date;
}

Milestone.init(
	{
		id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
		title: { type: DataTypes.STRING, allowNull: false },
		description: { type: DataTypes.TEXT, allowNull: false },
		status: {
			type: DataTypes.ENUM("pending", "in_progress", "completed"),
			defaultValue: "pending",
		},
		projectId: { type: DataTypes.INTEGER, allowNull: false },
	},
	{
		sequelize,
		tableName: "milestones",
		timestamps: true,
	}
);

Milestone.belongsTo(Project, { foreignKey: "projectId", as: "project" });
Project.hasMany(Milestone, { foreignKey: "projectId", as: "milestones" });

export default Milestone;
