import Link from "next/link";

import { ProductCard } from "@/components/product-card";
import { prisma } from "@/lib/prisma";
import { parseImages } from "@/lib/product-json";

export async function PopularProducts() {
  const products = await prisma.product.findMany({
    where: { isPublished: true },
    orderBy: { updatedAt: "desc" },
    take: 6,
  });

  if (!products.length) {
    return null;
  }

  return (
    <section className="border-b border-[var(--border)] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <h2 className="font-display text-3xl font-semibold tracking-wide sm:text-4xl">Популярные позиции</h2>
            <p className="max-w-2xl text-[var(--muted-foreground)]">
              Актуальные решения с производства: можно заказать как есть или адаптировать под проём и ТЗ.
            </p>
          </div>
          <Link className="text-sm font-semibold text-[var(--accent)] hover:underline" href="/catalog">
            Весь каталог →
          </Link>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <ProductCard
              key={p.id}
              id={p.id}
              slug={p.slug}
              name={p.name}
              shortDescription={p.shortDescription}
              category={p.category}
              priceFrom={Number(p.priceFrom)}
              imageUrl={parseImages(p.images)[0] ?? "/file.svg"}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
