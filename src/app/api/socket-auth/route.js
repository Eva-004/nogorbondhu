
import { NextResponse } from "next/server";
import { createHmac } from "crypto";
import { auth } from "@/lib/auth";

export const runtime = "nodejs";

export async function GET(request) {
  const session = await auth.api.getSession({
    headers: request.headers,
  });

  if (!session) {
    return NextResponse.json(
      { message: "Unauthorized" },
      { status: 401 }
    );
  }

  const secret = process.env.INTERNAL_API_SECRET;

  if (!secret) {
    return NextResponse.json(
      { message: "Server configuration error" },
      { status: 500 }
    );
  }

  const payload = Buffer.from(
    JSON.stringify({
      userId: session.user.id,
      name: session.user.name,
      exp: Math.floor(Date.now() / 1000) + 300,
    })
  ).toString("base64url");

  const signature = createHmac("sha256", secret)
    .update(payload)
    .digest("base64url");

  return NextResponse.json({
    token: `${payload}.${signature}`,
  });
}
