import { Optional } from "sequelize";

export interface BidAttributes {
	id: number;
	price: number;
	estimatedDuration: string;
	projectId: number;
	contractorId: number;
	createdAt?: Date;
	updatedAt?: Date;
}

export interface BidCreationAttributes extends Optional<BidAttributes, "id"> {}
