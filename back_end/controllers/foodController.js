import foodModel from "../models/foodModel.js";
import fs from "fs";

// add food items

const addFood = async (req, res) => {
 
   try {
    const imageFilename = req.file ? req.file.filename : null;

  // Step 2: Get all fields from the body
  const { name, description, price, category } = req.body;

      //  Step 1: Validate all required fields
    if (!name || !description || !price || !category) {
      return res.status(400).json({
        success: false,
        message: "All fields (name, description, price, category) are required.",
      });
    }


  const newFood = await foodModel.create({
    name,
    description,
    price,
    category,
    image: imageFilename, // store the uploaded image name



  });

  res.json({ success: true, message: "food added" });

   } catch (err) {
    console.error(err);
     res.status(500).json({ success: false, message: "Server error" });
  }
};



//list food items that save in data base 

const listFood = async (req,res)=>{
    
    try {
        const foods = await foodModel.findAll();

        res.json({success:true, data:foods})
    } catch (error) {
        console.log(error);
        res.json({success:false , message : "error food list"})
    }
};


// remove food items from data base 

const removeFood = async (req, res)=>{

try {
    const { id } = req.body; // get the food ID from URL
    // const id = parseInt(req.body.id);
    // Find the food item by primary key
    const food = await foodModel.findByPk(id);

       if (!food) {
      return res.status(404).json({ success: false, message: "Food not found" });
    }

     // Delete image file if it exists
    fs.unlink(`uploads/${food.image}`, (err) => {
      if (err) console.error("Image delete error:", err);
    });

   await foodModel.destroy({ where: { id: req.body.id } });
      //  await food.destroy();


  res.json({success : true, message : "food remove"})  
    
} catch (error) {

     console.log("Error removing food:", error);
    res.status(500).json({ success: false, message: "error" });
    
}

    

};

export { addFood, listFood , removeFood};
