import { NextRequest } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { apiError, apiResponse } from "@/lib/api";

type Params = { params: { slug: string } };

export async function GET(_req: NextRequest, { params }: Params) {
  const post = await prisma.post.findUnique({
    where: { slug: params.slug },
    include: {
      author: true,
      tags: { include: { tag: true } },
      _count: { select: { outgoingLinks: true } },
    },
  });

  if (!post) return apiError(404, "Artikel tidak ditemukan.");
  return apiResponse(post);
}

const UpdatePostSchema = z.object({
  title: z.string().min(3).max(200).optional(),
  subtitle: z.string().max(300).optional(),
  content: z.string().min(10).optional(),
  excerpt: z.string().max(500).optional(),
  category: z.string().max(60).optional(),
  autoLink: z.boolean().optional(),
  status: z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]).optional(),
});

export async function PUT(req: NextRequest, { params }: Params) {
  const body = await req.json().catch(() => null);
  const parsed = UpdatePostSchema.safeParse(body);
  if (!parsed.success) return apiError(400, parsed.error);

  try {
    const updated = await prisma.post.update({
      where: { slug: params.slug },
      data: {
        ...parsed.data,
        ...(parsed.data.status === "PUBLISHED" ? { publishedAt: new Date() } : {}),
      },
    });
    return apiResponse(updated);
  } catch {
    return apiError(404, "Artikel tidak ditemukan.");
  }
}

export async function DELETE(_req: NextRequest, { params }: Params) {
  try {
    await prisma.post.delete({ where: { slug: params.slug } });
    return apiResponse({ deleted: true });
  } catch {
    return apiError(404, "Artikel tidak ditemukan.");
  }
}
