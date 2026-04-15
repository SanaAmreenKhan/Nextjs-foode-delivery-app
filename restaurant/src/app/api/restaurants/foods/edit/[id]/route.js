import mongoose from "mongoose";
import { NextResponse } from "next/server";
import { FoodsModel } from "@/app/lib/foodsModel";
import { connectionStr } from "@/app/lib/db";

export async function GET(request, context) {
  try {
    const params = await context.params;
    const id = params.id;
    console.log("👉 ID:", id);

    // ✅ validate id (VERY IMPORTANT)
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json({
        success: false,
        error: "Invalid ID format",
      });
    }

    // ✅ connect DB
    await mongoose.connect(connectionStr);

    // ✅ find food
    const food = await FoodsModel.findById(id);

    if (!food) {
      return NextResponse.json({
        success: false,
        error: "Food item not found",
      });
    }

    return NextResponse.json({
      success: true,
      result: food,
    });
  } catch (error) {
    console.log("❌ ERROR:", error);

    return NextResponse.json({
      success: false,
      error: error.message,
    });
  }
}

export async function PUT(request, context) {
  try {
    const params = await context.params;
    const id = params.id;
    console.log("👉 ID:", id);

    // ✅ Validate ID
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json({
        success: false,
        error: "Invalid ID format",
      });
    }

    // ✅ Connect DB
    await mongoose.connect(connectionStr);

    // ✅ Get request body
    const body = await request.json();
    // ✅ Update using findByIdAndUpdate (cleaner)
    const food = await FoodsModel.findByIdAndUpdate(
      id,
      { $set: body },
      { new: true },
    );

    if (!food) {
      return NextResponse.json({
        success: false,
        error: "Food item not found",
      });
    }

    return NextResponse.json({
      success: true,
      result: food,
    });
  } catch (error) {
    console.log("❌ ERROR:", error);

    return NextResponse.json({
      success: false,
      error: error.message,
    });
  }
}
