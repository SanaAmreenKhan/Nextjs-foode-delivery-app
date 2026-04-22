import { connectionStr } from "@/app/lib/db";
import { ordersModel } from "@/app/lib/ordersModel";
import { restaurantSchema } from "@/app/lib/restaurantsModel";
import mongoose from "mongoose";
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const payload = await request.json();
    let result = null;
    let success = false;
    // ✅ connect DB
    await mongoose.connect(connectionStr);
    const order = new ordersModel(payload);
    result = await order.save();
    if (result) {
      success = true;
    }
    return NextResponse.json({ success, result });
  } catch (error) {
    console.error("Error creating order:", error);
  }
}

export async function GET(request) {
  try {
    const userId = request.nextUrl.searchParams.get("id");

    // ✅ validate userId
    if (!userId) {
      return NextResponse.json({
        success: false,
        error: "User ID is required",
      });
    }

    await mongoose.connect(connectionStr);

    const orders = await orderModel.find({ user_id: userId });

    // ✅ if no orders
    if (!orders || orders.length === 0) {
      return NextResponse.json({
        success: true,
        result: [],
      });
    }

    // ✅ fetch restaurant data
    const result = await Promise.all(
      orders.map(async (item) => {
        const resto = await restaurantSchema.findById(item.resto_id);

        return {
          data: resto,
          amount: item.amount,
          status: item.status,
        };
      }),
    );

    return NextResponse.json({
      success: true,
      result,
    });
  } catch (error) {
    console.log("❌ ERROR:", error);

    return NextResponse.json({
      success: false,
      error: error.message,
    });
  }
}
