import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { LeadRequestDialog } from "@/components/lead-request-dialog";
import { Button } from "@/components/ui/button";
import { CATEGORY_LABELS } from "@/lib/categories";
import { SITE_NAME } from "@/lib/constants";
import { prisma } from "@/lib/prisma";
import { parseImages, parseSpecifications } from "@/lib/product-json";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const product = await prisma.product.findFirst({
    where: { slug, isPublished: true },
    select: { name: true, shortDescription: true, images: true },
  });
  if (!product) return { title: "Товар не найден" };

  const img = parseImages(product.images)[0];
  return {
    title: product.name,
    description: product.shortDescription || product.name,
    openGraph: img
      ? {
          images: [{ url: img }],
        }
      : undefined,
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = await prisma.product.findFirst({
    where: { slug, isPublished: true },
  });
  if (!product) notFound();

  const images = parseImages(product.images);
  const specs = parseSpecifications(product.specifications);
  const price = Number(product.priceFrom);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="text-sm text-[var(--muted-foreground)]">
        <Link className="hover:text-[var(--foreground)]" href="/catalog">
          Каталог
        </Link>{" "}
        / <span className="text-[var(--foreground)]">{product.name}</span>
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-2">
        <div className="space-y-4">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)]">
            <Image
              src={images[0] ?? "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=1600&q=80"}
              alt={product.name}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          {images.length > 1 ? (
            <div className="grid grid-cols-4 gap-3">
              {images.slice(1, 5).map((src) => (
                <div key={src} className="relative aspect-square overflow-hidden rounded-lg border border-[var(--border)]">
                  <Image src={src} alt="" fill className="object-cover" sizes="120px" />
                </div>
              ))}
            </div>
          ) : null}
        </div>

        <div className="space-y-6">
          <div className="space-y-2">
            <div className="text-sm font-semibold uppercase tracking-wide text-[var(--accent)]">
              {CATEGORY_LABELS[product.category]}
            </div>
            <h1 className="font-display text-4xl font-semibold tracking-wide sm:text-5xl">{product.name}</h1>
            <p className="text-lg text-[var(--muted-foreground)]">{product.shortDescription}</p>
            <div className="font-display text-4xl font-semibold text-[var(--accent)]">
              от {price.toLocaleString("ru-RU")} ₽
            </div>
          </div>

          <p className="whitespace-pre-wrap text-base leading-relaxed text-[var(--muted-foreground)]">
            {product.description}
          </p>

          {specs ? (
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6">
              <div className="font-display text-xl font-semibold">Характеристики</div>
              <dl className="mt-4 grid gap-3">
                {Object.entries(specs).map(([k, v]) => (
                  <div key={k} className="grid grid-cols-1 gap-1 border-b border-[var(--border)] pb-3 last:border-b-0 sm:grid-cols-2">
                    <dt className="text-sm text-[var(--muted-foreground)]">{k}</dt>
                    <dd className="text-sm font-medium">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ) : null}

          <div className="flex flex-col gap-3 sm:flex-row">
            <LeadRequestDialog
              productId={product.id}
              productName={product.name}
              trigger={<Button size="lg" className="w-full sm:flex-1">Заказать этот товар</Button>}
            />
            <Button asChild size="lg" variant="outline" className="w-full sm:flex-1">
              <Link href={`/custom?product=${encodeURIComponent(product.slug)}`}>Заказать в другом размере / цвете</Link>
            </Button>
          </div>

          <p className="text-xs text-[var(--muted-foreground)]">
            Изготовление и монтаж выполняет {SITE_NAME}. Итоговая стоимость зависит от замера, покрытия и комплектации.
          </p>
        </div>
      </div>
    </div>
  );
}
