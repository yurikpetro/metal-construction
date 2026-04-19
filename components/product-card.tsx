"use client";

import Image from "next/image";
import Link from "next/link";
import type { ProductCategory } from "@prisma/client";
import { Heart } from "lucide-react";

import { LeadRequestDialog } from "@/components/lead-request-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { CATEGORY_LABELS } from "@/lib/categories";
import { cn } from "@/lib/utils";
import { useFavorites } from "@/components/favorites-provider";

const PLACEHOLDER =
  "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=1200&q=80";

type Props = {
  id: string;
  slug: string;
  name: string;
  shortDescription: string | null;
  category: ProductCategory;
  priceFrom: number;
  imageUrl: string;
};

export function ProductCard({ id, slug, name, shortDescription, category, priceFrom, imageUrl }: Props) {
  const fav = useFavorites();
  const img = imageUrl?.startsWith("http") || imageUrl?.startsWith("/") ? imageUrl : PLACEHOLDER;

  return (
    <Card className="overflow-hidden border-[var(--border)] bg-[var(--card)]">
      <CardHeader className="p-0">
        <div className="relative aspect-[4/3] w-full overflow-hidden">
          <Image src={img} alt={name} fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
          <div className="absolute left-3 top-3 flex items-center gap-2">
            <Badge variant="secondary">{CATEGORY_LABELS[category]}</Badge>
          </div>
          <button
            type="button"
            className={cn(
              "absolute right-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[color-mix(in_oklab,var(--background)_70%,transparent)] backdrop-blur",
              fav.has(id) ? "text-[var(--accent)]" : "text-[var(--foreground)]",
            )}
            onClick={() => fav.toggle(id)}
            aria-label={fav.has(id) ? "Убрать из избранного" : "В избранное"}
          >
            <Heart className={cn("h-5 w-5", fav.has(id) ? "fill-current" : "")} />
          </button>
        </div>
      </CardHeader>
      <CardContent className="space-y-2 p-6">
        <div className="font-display text-xl font-semibold leading-snug">{name}</div>
        <p className="line-clamp-3 text-sm text-[var(--muted-foreground)]">{shortDescription || "—"}</p>
        <div className="pt-2 font-display text-2xl font-semibold text-[var(--accent)]">
          от {priceFrom.toLocaleString("ru-RU")} ₽
        </div>
      </CardContent>
      <CardFooter className="flex flex-col gap-2 border-t border-[var(--border)] p-6 sm:flex-row">
        <Button asChild variant="outline" className="w-full sm:w-auto">
          <Link href={`/products/${slug}`}>Подробнее</Link>
        </Button>
        <div className="w-full sm:flex-1">
          <LeadRequestDialog
            productId={id}
            productName={name}
            trigger={<Button className="w-full">Оставить заявку</Button>}
          />
        </div>
      </CardFooter>
    </Card>
  );
}
