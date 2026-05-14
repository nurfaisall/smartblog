import { NextRequest } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { apiError, apiResponse } from "@/lib/api";
import { slugify } from "@/lib/format";

const ListQuery = z.object({
  category: z.string().optional(),
  search: z.string().optional(),
});

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const parsed = ListQuery.safeParse(Object.fromEntries(searchParams));
  if (!parsed.success) return apiError(400, parsed.error);

  const { category, search } = parsed.data;

  const terms = await prisma.glossaryTerm.findMany({
    where: {
      ...(category ? { category } : {}),
      ...(search ? { term: { contains: search, mode: "insensitive" } } : {}),
    },
    orderBy: { term: "asc" },
  });

  return apiResponse(terms, 200, { count: terms.length });
}

const CreateTermSchema = z.object({
  term: z.string().min(2).max(100),
  definition: z.string().min(5).max(2000),
  category: z.string().max(60).optional(),
  authorId: z.string(),
});

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const parsed = CreateTermSchema.safeParse(body);
  if (!parsed.success) return apiError(400, parsed.error);

  const slug = slugify(parsed.data.term);
  const exists = await prisma.glossaryTerm.findFirst({
    where: { OR: [{ slug }, { term: parsed.data.term }] },
  });
  if (exists) return apiError(409, `Istilah "${parsed.data.term}" sudah ada.`);

  const created = await prisma.glossaryTerm.create({
    data: { ...parsed.data, slug },
  });
  return apiResponse(created, 201);
}
