import { NextResponse } from "next/server";

import { requireAdminSession } from "@/lib/admin-session";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [totalLeads, byStatus, grouped] = await Promise.all([
    prisma.lead.count(),
    prisma.lead.groupBy({
      by: ["status"],
      _count: { _all: true },
    }),
    prisma.lead.groupBy({
      by: ["productId"],
      where: { productId: { not: null } },
      _count: { _all: true },
    }),
  ]);

  const topProducts = [...grouped].sort((a, b) => b._count._all - a._count._all).slice(0, 8);

  const productIds = topProducts.map((x) => x.productId).filter(Boolean) as string[];
  const products = await prisma.product.findMany({
    where: { id: { in: productIds } },
    select: { id: true, name: true, slug: true },
  });
  const productMap = new Map(products.map((p) => [p.id, p]));

  return NextResponse.json({
    totalLeads,
    byStatus: Object.fromEntries(byStatus.map((x) => [x.status, x._count._all])),
    popularProducts: topProducts
      .map((row) => {
        const p = row.productId ? productMap.get(row.productId) : undefined;
        return {
          productId: row.productId,
          count: row._count._all,
          name: p?.name ?? null,
          slug: p?.slug ?? null,
        };
      })
      .filter((x): x is { productId: string; count: number; name: string | null; slug: string | null } =>
        Boolean(x.productId),
      ),
  });
}
