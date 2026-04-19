import Link from "next/link";
import type { ProductCategory } from "@prisma/client";

import { ProductCard } from "@/components/product-card";
import { Button } from "@/components/ui/button";
import { CATEGORY_LABELS, CATEGORY_ORDER } from "@/lib/categories";
import { prisma } from "@/lib/prisma";
import { parseImages } from "@/lib/product-json";
import { cn } from "@/lib/utils";

export const dynamic = "force-dynamic";

function parseCategory(raw: string | undefined): ProductCategory | undefined {
  if (!raw) return undefined;
  return CATEGORY_ORDER.includes(raw as ProductCategory) ? (raw as ProductCategory) : undefined;
}

export default async function CatalogPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const sp = await searchParams;
  const category = parseCategory(sp.category);

  const products = await prisma.product.findMany({
    where: { isPublished: true, ...(category ? { category } : {}) },
    orderBy: [{ category: "asc" }, { name: "asc" }],
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="max-w-3xl space-y-3">
        <h1 className="font-display text-4xl font-semibold tracking-wide sm:text-5xl">Каталог</h1>
        <p className="text-[var(--muted-foreground)]">
          Двери, заборы, ограждения кровли и другие изделия. Цены — ориентир «от», точный расчёт после замера и ТЗ.
        </p>
      </div>

      <div className="mt-8 flex flex-wrap gap-2">
        <Button asChild variant={!category ? "default" : "outline"} size="sm">
          <Link href="/catalog">Все</Link>
        </Button>
        {CATEGORY_ORDER.map((c) => (
          <Button key={c} asChild variant={category === c ? "default" : "outline"} size="sm">
            <Link href={`/catalog?category=${c}`}>{CATEGORY_LABELS[c]}</Link>
          </Button>
        ))}
      </div>

      <div
        className={cn(
          "mt-10 grid gap-6",
          products.length ? "sm:grid-cols-2 lg:grid-cols-3" : "grid-cols-1",
        )}
      >
        {products.length === 0 ? (
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-10 text-[var(--muted-foreground)]">
            В этой категории пока нет позиций. Загляните позже или оставьте заявку на индивидуальное изготовление —{" "}
            <Link className="font-semibold text-[var(--accent)] hover:underline" href="/custom">
              форма «На заказ»
            </Link>
            .
          </div>
        ) : (
          products.map((p) => (
            <ProductCard
              key={p.id}
              id={p.id}
              slug={p.slug}
              name={p.name}
              shortDescription={p.shortDescription}
              category={p.category}
              priceFrom={Number(p.priceFrom)}
              imageUrl={parseImages(p.images)[0] ?? ""}
            />
          ))
        )}
      </div>
    </div>
  );
}
