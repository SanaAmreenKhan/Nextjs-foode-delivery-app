import { connectionStr } from "@/app/lib/db";
import { FoodsModel } from "@/app/lib/foodsModel";
import mongoose from "mongoose";
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const payload = await request.json();

    await mongoose.connect(connectionStr);

    // convert id if needed
    if (payload.resto_id) {
      payload.resto_id = new mongoose.Types.ObjectId(payload.resto_id);
    }

    const result = await new FoodsModel(payload).save();

    return NextResponse.json({ result, success: true });

  } catch (error) {
    console.log("ERROR:", error);
    return NextResponse.json({ success: false, error: error.message });
  }
}

export async function GET(request) {
  try {
    await mongoose.connect(connectionStr);

    const resto_id = request.nextUrl.searchParams.get("resto_id");

    if (!resto_id) {
      return NextResponse.json({
        success: false,
        error: "resto_id is required",
      });
    }

    if (!mongoose.Types.ObjectId.isValid(resto_id)) {
      return NextResponse.json({
        success: false,
        error: "Invalid resto_id",
      });
    }

    const foods = await FoodsModel.find({
      resto_id: new mongoose.Types.ObjectId(resto_id),
    });

    return NextResponse.json({ result: foods, success: true });

  } catch (error) {
    console.log("ERROR:", error);

    return NextResponse.json({
      success: false,
      error: error.message,
    });
  }
}