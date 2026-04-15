import mongoose from "mongoose";
import { NextResponse } from "next/server";
import { connectionStr } from "@/app/lib/db";
import { FoodsModel } from "@/app/lib/foodsModel";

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

    const foods = await FoodsModel.find({
      resto_id: new mongoose.Types.ObjectId(id),
    });

    return NextResponse.json({
      success: true,
      result: foods,
    });
  } catch (error) {
    console.log("❌ ERROR:", error);

    return NextResponse.json({
      success: false,
      error: error.message,
    });
  }
}

export async function DELETE(request, context) {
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
    const result = await FoodsModel.findByIdAndDelete(id);
    if (!result) {
      return NextResponse.json({
        success: false,
        error: "Food item not found",
      });
    }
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
