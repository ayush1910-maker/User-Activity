import sequelize from "../db/db.js";
import { DataTypes } from "sequelize";

const UserActivity = sequelize.define("user_activity" , 
    {
        id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            primaryKey: true,
            autoIncrement: true
        },

        user_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
            model: "user",
            key: "id"
        },
            onUpdate: "CASCADE",
            onDelete: "CASCADE"
        },

        calories: {
            type: DataTypes.INTEGER
        },

        steps: {
            type: DataTypes.INTEGER
        }
    },
    {
        tableName: "user_activity",
        timestamps: true
    }
)

export default UserActivity