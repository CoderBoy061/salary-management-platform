import {
  CreationOptional,
  DataTypes,
  InferAttributes,
  InferCreationAttributes,
  Model,
} from "sequelize";
import { sequelize } from "../config/sequelize";

export class EmployeeEntity extends Model<
  InferAttributes<EmployeeEntity>,
  InferCreationAttributes<EmployeeEntity>
> {
  declare id: CreationOptional<string>;
  declare fullName: string;
  declare email: string;
  declare jobTitle: string;
  declare country: string;
  declare salary: number;
  declare currency: string;
  declare department: string;
  declare dateOfJoining: Date;
  declare createdAt: CreationOptional<Date>;
  declare updatedAt: CreationOptional<Date>;
}

EmployeeEntity.init(
  {
    id: { type: DataTypes.STRING, primaryKey: true },
    fullName: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false, unique: true },
    jobTitle: { type: DataTypes.STRING, allowNull: false },
    country: { type: DataTypes.STRING, allowNull: false },
    salary: { type: DataTypes.FLOAT, allowNull: false },
    currency: { type: DataTypes.STRING(3), allowNull: false },
    department: { type: DataTypes.STRING, allowNull: false },
    dateOfJoining: { type: DataTypes.DATE, allowNull: false },
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
    updatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    sequelize,
    modelName: "Employee",
    tableName: "employees",
    indexes: [
      { fields: ["country"] },
      { fields: ["jobTitle", "country"] },
      { fields: ["fullName"] },
      { fields: ["email"] },
    ],
  },
);
