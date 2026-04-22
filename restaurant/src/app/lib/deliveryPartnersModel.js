import mongoose from "mongoose";

const deliveryPartner = new mongoose.Schema({
    name: String,
    mobile: String,
    password: String,
    city: String,
    address: String,
})

export const deliveryPartnerModel = mongoose.models.deliveryPartners || mongoose.model('deliveryPartners', deliveryPartner);