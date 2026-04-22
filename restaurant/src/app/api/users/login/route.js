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

    // ✅ basic validation
    if (!payload.email || !payload.password) {
      return NextResponse.json({
        success: false,
        error: "Email and password required",
      });
    }

    // ✅ find user
    result = await usersModel.findOne({
      email: payload.email,
      password: payload.password,
    });

    if (!result) {
      return NextResponse.json({
        success: false,
        error: "Invalid email or password",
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
