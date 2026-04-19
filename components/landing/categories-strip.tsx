import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { CATEGORY_LABELS, CATEGORY_ORDER } from "@/lib/categories";

export function CategoriesStrip() {
  return (
    <section className="border-b border-[var(--border)] py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <h2 className="font-display text-3xl font-semibold tracking-wide sm:text-4xl">Популярные направления</h2>
            <p className="max-w-2xl text-[var(--muted-foreground)]">
              Подбираем конструктив под задачу: от типовых решений для капремонта до индивидуальных проектов.
            </p>
          </div>
          <Link className="text-sm font-semibold text-[var(--accent)] hover:underline" href="/catalog">
            Перейти в каталог →
          </Link>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORY_ORDER.map((key) => (
            <Link
              key={key}
              href={`/catalog?category=${key}`}
              className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 transition-colors hover:border-[color-mix(in_oklab,var(--accent)_55%,var(--border))]"
            >
              <Badge variant="accent" className="mb-3">
                категория
              </Badge>
              <div className="font-display text-lg font-semibold">{CATEGORY_LABELS[key]}</div>
              <p className="mt-2 text-sm text-[var(--muted-foreground)]">Смотреть позиции и оставить заявку</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
