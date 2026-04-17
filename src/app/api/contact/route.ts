import { NextResponse } from "next/server";
import { getContactDb } from "@/lib/contactDb";

export const runtime = "nodejs";

type ContactPayload = {
  name?: string;
  email?: string;
  phone?: string;
  query?: string;
};

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;

    const name = body.name?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const phone = body.phone?.trim() ?? "";
    const query = body.query?.trim() ?? "";

    if (!name || !email || !query) {
      return NextResponse.json(
        { message: "Name, email, and query description are required." },
        { status: 400 },
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { message: "Please enter a valid email address." },
        { status: 400 },
      );
    }

    const db = await getContactDb();
    await db.run(
      `INSERT INTO contact_requests (name, email, phone, query) VALUES (?, ?, ?, ?)`,
      [name, email, phone || null, query],
    );

    return NextResponse.json({ message: "Your request has been submitted." });
  } catch {
    return NextResponse.json(
      { message: "Unable to submit right now. Please try again." },
      { status: 500 },
    );
  }
}
