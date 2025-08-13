import { Optional } from "sequelize";

export interface MilestoneAttributes {
	id: number;
	title: string;
	description: string;
	status: "pending" | "in_progress" | "completed";
	projectId: number;
	createdAt?: Date;
	updatedAt?: Date;
}

export interface MilestoneCreationAttributes
	extends Optional<MilestoneAttributes, "id"> {}
