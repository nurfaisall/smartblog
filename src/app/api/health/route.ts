import { prisma } from "@/lib/prisma";
import { apiResponse, apiError } from "@/lib/api";

export async function GET() {
  try {
    await prisma.$queryRaw`SELECT 1`;
    return apiResponse({ status: "ok", db: "ok", time: new Date().toISOString() });
  } catch (e) {
    const message = e instanceof Error ? e.message : "DB unreachable";
    return apiError(503, `Database tidak terjangkau: ${message}`);
  }
}
