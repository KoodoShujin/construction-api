import { Optional } from "sequelize";
import { UserRole } from "../enums/user.enum";

export interface UserAttributes {
	id: number;
	name: string;
	email: string;
	password: string;
	role: UserRole;
	createdAt?: Date;
	updatedAt?: Date;
}

export interface UserCreationAttributes
	extends Optional<UserAttributes, "id"> {}
