import { connectionStr } from "@/app/lib/db";
import { restaurantSchema } from "@/app/lib/restaurantsModel";
import mongoose from "mongoose";
import { NextResponse } from "next/server";

export async function GET(request) {
  try {
    let queryParams = request.nextUrl.searchParams;
    let location = queryParams.get("location");
    let restaurant = queryParams.get("restaurant");

    await mongoose.connect(connectionStr);

    let query = {};

    // ✅ if location exists → match anywhere
    if (location) {
      query.city = { $regex: location, $options: "i" };
    }

    // ✅ if restaurant exists → match anywhere
    if (restaurant) {
      query.name = { $regex: restaurant, $options: "i" };
    }

    const restaurants = await restaurantSchema.find(query);

    return NextResponse.json({
      success: true,
      result: restaurants,
    });
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: error.message,
    });
  }
}
