import { NextResponse } from "next/server";

import { requireAdminSession } from "@/lib/admin-session";
import { prisma } from "@/lib/prisma";
import { productCreateSchema } from "@/lib/validators";

export async function GET() {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const products = await prisma.product.findMany({
    orderBy: { updatedAt: "desc" },
  });

  return NextResponse.json({
    products: products.map((p) => ({
      ...p,
      priceFrom: p.priceFrom.toString(),
    })),
  });
}

export async function POST(req: Request) {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const json = await req.json().catch(() => null);
  const parsed = productCreateSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: "Неверные данные", issues: parsed.error.flatten() }, { status: 400 });
  }

  const data = parsed.data;
  const product = await prisma.product.create({
    data: {
      name: data.name,
      slug: data.slug,
      category: data.category,
      description: data.description,
      shortDescription: data.shortDescription,
      priceFrom: data.priceFrom,
      images: data.images,
      specifications: data.specifications ?? undefined,
      isPublished: data.isPublished ?? true,
    },
  });

  return NextResponse.json({
    product: { ...product, priceFrom: product.priceFrom.toString() },
  });
}
