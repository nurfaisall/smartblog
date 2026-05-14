import { NextRequest } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { apiError, apiResponse } from "@/lib/api";
import { slugify } from "@/lib/format";

const ListQuery = z.object({
  status: z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]).optional(),
  category: z.string().optional(),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  cursor: z.string().optional(),
});

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const parsed = ListQuery.safeParse(Object.fromEntries(searchParams));
  if (!parsed.success) return apiError(400, parsed.error);

  const { status, category, limit, cursor } = parsed.data;

  const posts = await prisma.post.findMany({
    where: {
      ...(status ? { status } : { status: "PUBLISHED" }),
      ...(category ? { category } : {}),
    },
    include: {
      author: { select: { id: true, name: true } },
      _count: { select: { outgoingLinks: true, terms: true } },
    },
    orderBy: { publishedAt: "desc" },
    take: limit + 1,
    ...(cursor ? { cursor: { id: cursor }, skip: 1 } : {}),
  });

  const hasMore = posts.length > limit;
  const data = hasMore ? posts.slice(0, limit) : posts;
  const nextCursor = hasMore ? data[data.length - 1].id : null;

  return apiResponse(data, 200, { nextCursor, count: data.length });
}

const CreatePostSchema = z.object({
  title: z.string().min(3).max(200),
  subtitle: z.string().max(300).optional(),
  content: z.string().min(10),
  excerpt: z.string().max(500).optional(),
  category: z.string().max(60).optional(),
  authorId: z.string(),
  autoLink: z.boolean().default(true),
  status: z.enum(["DRAFT", "PUBLISHED"]).default("DRAFT"),
});

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const parsed = CreatePostSchema.safeParse(body);
  if (!parsed.success) return apiError(400, parsed.error);

  const { title, status, ...rest } = parsed.data;
  const slug = slugify(title);

  const exists = await prisma.post.findUnique({ where: { slug } });
  if (exists) return apiError(409, `Slug "${slug}" sudah dipakai.`);

  const created = await prisma.post.create({
    data: {
      ...rest,
      title,
      slug,
      status,
      publishedAt: status === "PUBLISHED" ? new Date() : null,
    },
  });

  return apiResponse(created, 201);
}
