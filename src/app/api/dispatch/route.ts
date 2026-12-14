import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, phone, location, vehicleType, serviceRequired } = body ?? {};

    if (!name || !phone || !location) {
      return NextResponse.json(
        { error: "Name, phone, and breakdown location are required." },
        { status: 400 }
      );
    }

    const ticketId = `HH-${Date.now().toString().slice(-6)}`;

    return NextResponse.json(
      {
        status: "dispatched",
        ticketId,
        receivedAt: new Date().toISOString(),
        summary: {
          name,
          phone,
          location,
          vehicleType: vehicleType || "Car",
          serviceRequired: serviceRequired || "Roadside Assistance",
        },
        helpline: "+91 76689 66708",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid dispatch payload." },
      { status: 400 }
    );
  }
}
