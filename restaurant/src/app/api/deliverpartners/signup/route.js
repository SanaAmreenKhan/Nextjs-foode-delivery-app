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

    // ✅ LOGIN FLOW
    if (payload.login) {
      result = await deliveryPartnerModel.findOne({
        mobile: payload.mobile,
        password: payload.password,
      });

      if (result) {
        success = true;
      } else {
        return NextResponse.json({
          success: false,
          error: "Invalid mobile or password",
        });
      }
    }

    // ✅ REGISTER FLOW
    else {
      // optional validation
      if (!payload.mobile || !payload.password) {
        return NextResponse.json({
          success: false,
          error: "mobile and password required",
        });
      }

      const user = new deliveryPartnerModel(payload);
      result = await user.save();

      success = true;
    }

    return NextResponse.json({ success, result });
  } catch (error) {
    console.log("❌ ERROR:", error);

    return NextResponse.json({
      success: false,
      error: error.message,
    });
  }
}
