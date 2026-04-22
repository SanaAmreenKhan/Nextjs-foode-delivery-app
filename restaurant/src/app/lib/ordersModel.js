import mongoose from "mongoose";

const orderModel = new mongoose.Schema({
    user_id: mongoose.Types.ObjectId,
    foodItemsIds: String,
    resto_id: mongoose.Types.ObjectId,
    deliveryBoy_id: mongoose.Types.ObjectId,
    status: String,
    amount: Number,
    status: String,
})

export const ordersModel = mongoose.models.orders || mongoose.model("orders", orderModel);