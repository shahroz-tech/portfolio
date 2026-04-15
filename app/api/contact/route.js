import { NextResponse } from "next/server";
import { dbConnect } from "@/lib/mongodb";
import { sendAcknowledgement, sendAdminNotification } from "@/lib/mailer";
import Message from "@/models/Message";

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request) {
  try {
    const body = await request.json();
    const name = body?.name?.trim();
    const email = body?.email?.trim().toLowerCase();
    const message = body?.message?.trim();

    if (!name || !email || !message) {
      return NextResponse.json({ error: "All fields are required." }, { status: 400 });
    }

    if (!isValidEmail(email)) {
      return NextResponse.json({ error: "Please provide a valid email." }, { status: 400 });
    }

    await dbConnect();
    await Message.create({ name, email, message });

    try {
      await sendAcknowledgement({ to: email, name });
    } catch (mailError) {
      console.error("Acknowledgement email failed:", mailError);
    }

    try {
      await sendAdminNotification({ name, email, message });
    } catch (mailError) {
      console.error("Admin notification email failed:", mailError);
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json({ error: "Failed to submit message." }, { status: 500 });
  }
}
