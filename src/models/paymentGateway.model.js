import sequelize from "../db/db.js";
import { DataTypes } from "sequelize";

const PaymentGateway = sequelize.define("payment_gateway" , 
    {
        id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            autoIncrement: true,
            primaryKey: true
        },

        user_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: "user", 
                key: "id",
            },
            onDelete: "CASCADE",
        },

        order_id: {
            type: DataTypes.STRING,
            allowNull: true, 
            unique: true,
        },

        amount: {
          type: DataTypes.FLOAT,
          allowNull: false,
        },

        currency: {
          type: DataTypes.STRING,
          allowNull: false,
          defaultValue: "USD",
        },

        payment_method: {
          type: DataTypes.STRING, 
          allowNull: true,
        },

        transaction_id: {
          type: DataTypes.STRING,
          unique: true, 
        },

        payment_status: {
          type: DataTypes.ENUM("pending", "completed", "failed"),
        },

        description: {
          type: DataTypes.STRING,
        },
    },
    {
        timestamps: true,
        tableName: "payment_gateway"
    }
)

export default PaymentGateway