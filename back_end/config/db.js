// import { Sequelize } from "sequelize";
// import dotenv from "dotenv";

// dotenv.config();

// const sequelize = new Sequelize(
//   process.env.DB_NAME,     // database
//   process.env.DB_USER,     // user
//   process.env.DB_PASS,     // password
//   {                        // config object
//     host: process.env.DB_HOST,
//     dialect: "postgres",
//     logging: false,
//   }
// );
// // postgresql:postgres:[YOUR-PASSWORD]@db.ivitnzimhsxsznwyvvcm.supabase.co:5432/postgres




//   export default sequelize ; 

import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config();

const sequelize = new Sequelize(process.env.DATABASE_URL, {
  dialect: "postgres",
  logging: false,
  dialectOptions: {
    ssl: {
      require: true,
      rejectUnauthorized: false  // Required for Supabase
    }
  }
});

// Test connection on startup
try {
  await sequelize.authenticate();
  console.log('✅ Connected to Supabase successfully!');
} catch (error) {
  console.error('❌ Supabase connection failed:', error.message);
}

export default sequelize;




