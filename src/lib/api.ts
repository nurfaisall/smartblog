import { NextResponse } from "next/server";
import type { ZodError } from "zod";

type Meta = Record<string, unknown>;

export function apiResponse<T>(data: T, status = 200, meta?: Meta) {
  return NextResponse.json({ data, error: null, meta: meta ?? null }, { status });
}

export function apiError(status: number, message: string | ZodError, meta?: Meta) {
  const error =
    typeof message === "string"
      ? { message }
      : { message: "Validasi gagal", issues: message.issues };
  return NextResponse.json({ data: null, error, meta: meta ?? null }, { status });
}
