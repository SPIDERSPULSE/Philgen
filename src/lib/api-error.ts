import { NextResponse } from "next/server";
import { ZodError } from "zod";

/** Logs the real cause and gives the visitor a message with no internal detail. */
export function apiError(err: unknown, message = "Something went wrong. Please try again.") {
  if (err instanceof ZodError || err instanceof SyntaxError) {
    return NextResponse.json({ error: "Please check the details and try again." }, { status: 400 });
  }
  console.error("[api]", err);
  return NextResponse.json({ error: message }, { status: 500 });
}
