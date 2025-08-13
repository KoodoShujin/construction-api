import { Optional } from "sequelize";

export interface ProjectAttributes {
	id: number;
	title: string;
	description: string;
	location: string;
	homeownerId: number;
	createdAt?: Date;
	updatedAt?: Date;
}

export interface ProjectCreationAttributes
	extends Optional<ProjectAttributes, "id"> {}
