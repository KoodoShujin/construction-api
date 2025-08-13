import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../config/db";
import Project from "./project.model";
import User from "./user.model";
import {
	BidAttributes,
	BidCreationAttributes,
} from "../@types/interfaces/bid.interface";

class Bid
	extends Model<BidAttributes, BidCreationAttributes>
	implements BidAttributes
{
	public id!: number;
	public price!: number;
	public estimatedDuration!: string;
	public projectId!: number;
	public contractorId!: number;
	public readonly createdAt!: Date;
	public readonly updatedAt!: Date;
}

Bid.init(
	{
		id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
		price: { type: DataTypes.FLOAT, allowNull: false },
		estimatedDuration: { type: DataTypes.STRING, allowNull: false },
		projectId: { type: DataTypes.INTEGER, allowNull: false },
		contractorId: { type: DataTypes.INTEGER, allowNull: false },
	},
	{
		sequelize,
		tableName: "bids",
		timestamps: true,
	}
);

Bid.belongsTo(Project, { foreignKey: "projectId", as: "project" });
Project.hasMany(Bid, { foreignKey: "projectId", as: "bids" });

Bid.belongsTo(User, { foreignKey: "contractorId", as: "contractor" });
User.hasMany(Bid, { foreignKey: "contractorId", as: "bids" });

export default Bid;
