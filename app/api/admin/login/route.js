import { NextResponse } from "next/server";
import { isAdminPassword, makeToken } from "@/lib/adminAuth";

export async function POST(request) {
  try {
    const { password } = await request.json();

    if (!isAdminPassword(password)) {
      return NextResponse.json({ error: "Invalid password." }, { status: 401 });
    }

    const token = makeToken();
    const response = NextResponse.json({ ok: true });

    response.cookies.set("admin_session", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return response;
  } catch (error) {
    console.error("Admin login error:", error);
    return NextResponse.json({ error: "Login failed." }, { status: 500 });
  }
}
