import { NextResponse } from "next/server";
import { auth } from "./lib/auth";

export async function proxy(request) {
  const session = await auth.api.getSession({
    headers: request.headers,
  });

  if (!session) {
    const loginUrl = new URL("/login", request.url);

    loginUrl.searchParams.set(
      "redirect",
      request.nextUrl.pathname
    );

    const response = NextResponse.redirect(loginUrl);
    response.headers.set("Cache-Control", "no-store");

    return response;
  }

  const response = NextResponse.next();

  response.headers.set(
    "Cache-Control",
    "private, no-store, max-age=0, must-revalidate"
  );

  return response;
}

export const config = {
  matcher: ["/dashboard/:path*", "/report-problem"],
};