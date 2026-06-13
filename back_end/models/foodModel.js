import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const foodModel= sequelize.define("foodschema", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  name: {
    type: DataTypes.STRING(100),
    allowNull: false,
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: false,
  },

  price: {
    type: DataTypes.DECIMAL(10, 2), // number with 2 decimal places (e.g. 499.99)
    allowNull: false,
    validate: {
      min: 0, // prevents negative price
    },
  },

   image: {
    type: DataTypes.STRING,        
    allowNull: true,              
  },

    category: {
    type: DataTypes.STRING(50),    // e.g. "Pizza", "Burger", "Drinks"
    allowNull: false,
  },
  
 
},
{
    freezeTableName: true,           // table name will be exactly "Food" (not pluralized to "Foods")
  timestamps: true               // automatically adds createdAt and updatedAt columns

}
);


export  default foodModel;
