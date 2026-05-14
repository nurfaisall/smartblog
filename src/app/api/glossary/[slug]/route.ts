import { NextRequest } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { apiError, apiResponse } from "@/lib/api";

type Params = { params: { slug: string } };

export async function GET(_req: NextRequest, { params }: Params) {
  const term = await prisma.glossaryTerm.findUnique({ where: { slug: params.slug } });
  if (!term) return apiError(404, "Istilah tidak ditemukan.");
  return apiResponse(term);
}

const UpdateSchema = z.object({
  definition: z.string().min(5).max(2000).optional(),
  category: z.string().max(60).optional(),
});

export async function PUT(req: NextRequest, { params }: Params) {
  const body = await req.json().catch(() => null);
  const parsed = UpdateSchema.safeParse(body);
  if (!parsed.success) return apiError(400, parsed.error);

  try {
    const updated = await prisma.glossaryTerm.update({
      where: { slug: params.slug },
      data: parsed.data,
    });
    return apiResponse(updated);
  } catch {
    return apiError(404, "Istilah tidak ditemukan.");
  }
}

export async function DELETE(_req: NextRequest, { params }: Params) {
  try {
    await prisma.glossaryTerm.delete({ where: { slug: params.slug } });
    return apiResponse({ deleted: true });
  } catch {
    return apiError(404, "Istilah tidak ditemukan.");
  }
}
