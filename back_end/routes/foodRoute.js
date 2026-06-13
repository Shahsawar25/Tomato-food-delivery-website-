import express from "express";
import { addFood, listFood, removeFood } from "../controllers/foodController.js";
import multer from "multer";

const foodRouter = express.Router();

//image Storage Engine 

const storage = multer.diskStorage({
    destination : "uploads",
    filename :(req, file, cb)=>{
    return cb(null, `${Date.now()} ${file.originalname}`)
    }
});

const upload  = multer({
    storage:storage
});

//add routes

foodRouter.post("/add",upload.single("image"), addFood );
//get all items route

foodRouter.get("/list",listFood);

// remove items routes
foodRouter.post("/remove",removeFood);



export default foodRouter;