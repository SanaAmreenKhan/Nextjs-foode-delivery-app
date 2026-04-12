import { connectionString } from "@/app/lib/db";
import { restaurantSchema } from "@/app/lib/restaurantsModel";
import mongoose from "mongoose";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    await mongoose.connect(connectionString);

    const data = await restaurantSchema.find();

    return NextResponse.json({
      result: true,
      data: data,
    });
  } catch (error) {
    return NextResponse.json({
      result: false,
      error: error.message,
    });
  }
}

export async function POST(request) {
  try {
    const { email, password, name, city, address, contact } =
      await request.json();

    await mongoose.connect(connectionString);

    const newRestaurant = new restaurantSchema({
      email,
      password,
      name,
      city,
      address,
      contact,
    });

    const result = await newRestaurant.save();

    return NextResponse.json({
      result: result,
      success: true,
    });
  } catch (error) {
    return NextResponse.json({
      result: false,
      error: error.message,
    });
  }
}
