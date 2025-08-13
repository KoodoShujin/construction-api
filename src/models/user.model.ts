import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../config/db";
import {
	UserAttributes,
	UserCreationAttributes,
} from "../@types/interfaces/user.interface";
import { UserRole } from "../@types/enums/user.enum";

class User
	extends Model<UserAttributes, UserCreationAttributes>
	implements UserAttributes
{
	public readonly id!: number;
	public name!: string;
	public email!: string;
	public password!: string;
	public role!: UserRole;
	public readonly createdAt!: Date;
	public readonly updatedAt!: Date;
}

User.init(
	{
		id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
		name: { type: DataTypes.STRING, allowNull: false },
		email: { type: DataTypes.STRING, allowNull: false, unique: true },
		password: { type: DataTypes.STRING, allowNull: false },
		role: {
			type: DataTypes.ENUM(...Object.values(UserRole)),
			allowNull: false,
		},
	},
	{
		sequelize,
		timestamps: true,
		tableName: "users",
	}
);

export default User;
