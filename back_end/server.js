import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import sequelize from "./config/db.js"; 
import foodRouter from "./routes/foodRoute.js";
import e from "cors";
import dns from "dns";






//App confiq

const app = express();
const port = 4000;

// middlerware
app.use(express.json());
app.use(cors());
// env 
dotenv.config();
dns.setDefaultResultOrder("ipv4first");


// db connection
async function connectDB() {
  try {
    await sequelize.authenticate();
    console.log("✅ PostgreSQL Connected");
    await sequelize.sync();
    console.log("✅ Tables synced");
  } catch (err) {
    console.error("❌ DB connection failed:", err);
  }
}

connectDB();


//API Ends point 

app.use("/api/food", foodRouter);
app.use("/images",express.static("uploads"));

app.get("/", (req, res)=>{
   res.send("API WOrkING")
});




app.listen(port,()=>{
    console.log(`server is runing of port http://localhost:${port}`);
});