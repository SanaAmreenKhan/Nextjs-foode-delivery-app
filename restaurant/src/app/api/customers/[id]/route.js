import { connectionStr } from "@/app/lib/db";
import { FoodsModel } from "@/app/lib/foodsModel";
import { restaurantSchema } from "@/app/lib/restaurantsModel";
import mongoose from "mongoose";
import { NextResponse } from "next/server";

export async function GET(request, context) {
  try {
    const params = await context.params;
    const id = params.id;
    console.log("👉 ID:", id);

    if (!id) {
      return NextResponse.json({
        success: false,
        error: "id is required",
      });
    }

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json({
        success: false,
        error: "Invalid id",
      });
    }

    await mongoose.connect(connectionStr);

    const restaurantDetails = await restaurantSchema.findOne({ _id: id });

    if (!restaurantDetails) {
      return NextResponse.json({
        success: false,
        error: "Restaurant not found",
      });
    }
    const foodItems = await FoodsModel.find({ resto_id: id });
    return NextResponse.json({
      success: true,
      details: restaurantDetails,
      foodItems: foodItems,
    });
  } catch (error) {
    console.log("❌ ERROR:", error);

    return NextResponse.json({
      success: false,
      error: error.message,
    });
  }
}
