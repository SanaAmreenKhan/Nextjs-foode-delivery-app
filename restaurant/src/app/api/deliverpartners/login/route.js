import { connectionStr } from "@/app/lib/db";
import { deliveryPartnerModel } from "@/app/lib/deliveryPartnersModel";
import mongoose from "mongoose";
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const payload = await request.json();

    let result = null;
    let success = false;

    // ✅ connect DB
    await mongoose.connect(connectionStr);

    // ✅ basic validation
    if (!payload.mobile || !payload.password) {
      return NextResponse.json({
        success: false,
        error: "mobile and password required",
      });
    }

    // ✅ find user
    result = await deliveryPartnerModel.findOne({
      mobile: payload.mobile,
      password: payload.password,
    });

    if (!result) {
      return NextResponse.json({
        success: false,
        error: "Invalid mobile or password",
      });
    }

    // ✅ success response (YOU MISSED THIS)
    return NextResponse.json({
      success: true,
      result,
    });
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: error.message,
    });
  }
}
