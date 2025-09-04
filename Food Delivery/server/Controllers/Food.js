import mongoose from "mongoose";
import Food from "../models/Food.js";
export const addProducts = async (req, res) => {
  try {
    const foodData = req.body;
    if (!Array.isArray(foodData)) {
      return res
        .status(409)
        .send("Invalid request. Expected an array of foods.");
    }
    let createdfoods = [];
    for (const foodInfo of foodData) {
      const { name, desc, img, price, ingredients, category } = foodInfo;
      const product = new Food({
        name,
        desc,
        img,
        price,
        ingredients,
        category,
      });
      const createdFoods = await product.save();
      createdfoods.push(createdFoods)
    }
    return res.status(200).send({message:"Product added successfully"})
  } catch (error) {
    return res.status(500).send({message:"Internal server error",error})
  }
};
