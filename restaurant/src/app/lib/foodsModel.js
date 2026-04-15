import mongoose from "mongoose";

const foodsModel = new mongoose.Schema({
    name: String,
    price: Number,
    resto_id: String,
    img_path: String,
    description: String
});

export const FoodsModel =
  mongoose.models.Foods || mongoose.model("Foods", foodsModel);