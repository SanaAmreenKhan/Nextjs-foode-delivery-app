import { connectionStr } from "@/app/lib/db";
import { usersModel } from "@/app/lib/usersModel";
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
      result = await usersModel.findOne({
        email: payload.email,
        password: payload.password,
      });

      if (result) {
        success = true;
      } else {
        return NextResponse.json({
          success: false,
          error: "Invalid email or password",
        });
      }
    }

    // ✅ REGISTER FLOW
    else {
      // optional validation
      if (!payload.email || !payload.password) {
        return NextResponse.json({
          success: false,
          error: "Email and password required",
        });
      }

      const user = new usersModel(payload);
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
