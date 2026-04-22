import { connectionStr } from "@/app/lib/db";
import { deliveryPartnerModel } from "@/app/lib/deliveryPartnersModel";
import mongoose from "mongoose";
import { NextResponse } from "next/server";

export async function GET(request, context) {
  const params = await context.params;
  const city = params.city;

  let success = false;
  await mongoose.connect(connectionStr);

  let filter = { city: { $regex: new RegExp(city, "i") } };
  const result = await deliveryPartnerModel.find(filter);

  return NextResponse.json({
    success: true,
    result: result,
  });
}
