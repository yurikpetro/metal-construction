import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function AdminHomePage() {
  const [totalLeads, totalProducts, byStatus, grouped] = await Promise.all([
    prisma.lead.count(),
    prisma.product.count({ where: { isPublished: true } }),
    prisma.lead.groupBy({ by: ["status"], _count: { _all: true } }),
    prisma.lead.groupBy({
      by: ["productId"],
      where: { productId: { not: null } },
      _count: { _all: true },
    }),
  ]);

  const top = [...grouped].sort((a, b) => b._count._all - a._count._all).slice(0, 5);
  const ids = top.map((x) => x.productId).filter(Boolean) as string[];
  const products = await prisma.product.findMany({
    where: { id: { in: ids } },
    select: { id: true, name: true, slug: true },
  });
  const map = new Map(products.map((p) => [p.id, p]));

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl font-semibold tracking-wide">Обзор</h1>
        <p className="mt-2 text-sm text-[var(--muted-foreground)]">Ключевые показатели и загрузка заявок.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6">
          <div className="text-xs font-semibold uppercase tracking-wide text-[var(--muted-foreground)]">Заявки</div>
          <div className="mt-2 font-display text-4xl font-semibold">{totalLeads}</div>
        </div>
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6">
          <div className="text-xs font-semibold uppercase tracking-wide text-[var(--muted-foreground)]">
            Опубликовано товаров
          </div>
          <div className="mt-2 font-display text-4xl font-semibold">{totalProducts}</div>
        </div>
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6">
          <div className="text-xs font-semibold uppercase tracking-wide text-[var(--muted-foreground)]">
            Новые заявки
          </div>
          <div className="mt-2 font-display text-4xl font-semibold">
            {byStatus.find((x) => x.status === "NEW")?._count._all ?? 0}
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6">
          <div className="font-display text-xl font-semibold">Статусы заявок</div>
          <ul className="mt-4 space-y-2 text-sm">
            {byStatus.map((x) => (
              <li key={x.status} className="flex items-center justify-between gap-3">
                <span className="text-[var(--muted-foreground)]">{x.status}</span>
                <span className="font-semibold">{x._count._all}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6">
          <div className="font-display text-xl font-semibold">Популярные товары (по заявкам)</div>
          <ul className="mt-4 space-y-2 text-sm">
            {top.length === 0 ? (
              <li className="text-[var(--muted-foreground)]">Пока нет привязанных заявок к товарам.</li>
            ) : (
              top.map((row) => {
                const p = row.productId ? map.get(row.productId) : undefined;
                return (
                  <li key={row.productId ?? "x"} className="flex items-center justify-between gap-3">
                    <span className="min-w-0 truncate">{p?.name ?? row.productId}</span>
                    <span className="font-semibold">{row._count._all}</span>
                  </li>
                );
              })
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}
