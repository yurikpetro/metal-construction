"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { ProductCategory } from "@prisma/client";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CATEGORY_LABELS, CATEGORY_ORDER } from "@/lib/categories";

type Mode = "create" | "edit";

type Initial = {
  id?: string;
  name: string;
  slug: string;
  category: ProductCategory;
  description: string;
  shortDescription: string;
  priceFrom: string;
  imagesText: string;
  specsText: string;
  isPublished: boolean;
};

function parseSpecs(text: string): Record<string, string> | undefined {
  const lines = text
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);
  const out: Record<string, string> = {};
  for (const line of lines) {
    const idx = line.indexOf(":");
    if (idx === -1) continue;
    const k = line.slice(0, idx).trim();
    const v = line.slice(idx + 1).trim();
    if (k) out[k] = v;
  }
  return Object.keys(out).length ? out : undefined;
}

export function ProductForm({ mode, initial }: { mode: Mode; initial: Initial }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [values, setValues] = useState<Initial>(initial);

  const title = useMemo(() => (mode === "create" ? "Новый товар" : "Редактирование"), [mode]);

  async function save() {
    setLoading(true);
    try {
      const images = values.imagesText
        .split("\n")
        .map((x) => x.trim())
        .filter(Boolean);
      const specifications = parseSpecs(values.specsText);

      const payload = {
        name: values.name,
        slug: values.slug,
        category: values.category,
        description: values.description,
        shortDescription: values.shortDescription || undefined,
        priceFrom: Number(values.priceFrom),
        images,
        specifications,
        isPublished: values.isPublished,
      };

      const url = mode === "create" ? "/api/admin/products" : `/api/admin/products/${initial.id}`;
      const method = mode === "create" ? "POST" : "PATCH";

      const res = await fetch(url, {
        method,
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json().catch(() => null)) as { error?: string } | null;
      if (!res.ok) {
        throw new Error(data?.error || "Не удалось сохранить");
      }
      toast.success("Сохранено");
      router.push("/admin/products");
      router.refresh();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Ошибка сохранения");
    } finally {
      setLoading(false);
    }
  }

  async function uploadFile(file: File) {
    const fd = new FormData();
    fd.set("file", file);
    const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
    const data = (await res.json().catch(() => null)) as { url?: string; error?: string } | null;
    if (!res.ok) {
      throw new Error(data?.error || "Ошибка загрузки");
    }
    if (!data?.url) throw new Error("Нет URL");
    return data.url;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-semibold tracking-wide">{title}</h1>
        <p className="mt-2 text-sm text-[var(--muted-foreground)]">
          Изображения: URL построчно (или загрузите файл — добавим строку в список).
        </p>
      </div>

      <div className="grid gap-4 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6">
        <div className="grid gap-2 sm:grid-cols-2">
          <div className="grid gap-2">
            <Label htmlFor="pf-name">Название</Label>
            <Input id="pf-name" value={values.name} onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))} />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="pf-slug">Slug (латиница)</Label>
            <Input id="pf-slug" value={values.slug} onChange={(e) => setValues((v) => ({ ...v, slug: e.target.value }))} />
          </div>
        </div>

        <div className="grid gap-2">
          <Label htmlFor="pf-cat">Категория</Label>
          <select
            id="pf-cat"
            className="h-10 rounded-md border border-[var(--border)] bg-[var(--background)] px-3 text-sm"
            value={values.category}
            onChange={(e) => setValues((v) => ({ ...v, category: e.target.value as ProductCategory }))}
          >
            {CATEGORY_ORDER.map((c) => (
              <option key={c} value={c}>
                {CATEGORY_LABELS[c]}
              </option>
            ))}
          </select>
        </div>

        <div className="grid gap-2">
          <Label htmlFor="pf-short">Краткое описание</Label>
          <Input
            id="pf-short"
            value={values.shortDescription}
            onChange={(e) => setValues((v) => ({ ...v, shortDescription: e.target.value }))}
          />
        </div>

        <div className="grid gap-2">
          <Label htmlFor="pf-desc">Описание</Label>
          <Textarea
            id="pf-desc"
            rows={8}
            value={values.description}
            onChange={(e) => setValues((v) => ({ ...v, description: e.target.value }))}
          />
        </div>

        <div className="grid gap-2 sm:grid-cols-2">
          <div className="grid gap-2">
            <Label htmlFor="pf-price">Цена «от» (₽)</Label>
            <Input
              id="pf-price"
              inputMode="decimal"
              value={values.priceFrom}
              onChange={(e) => setValues((v) => ({ ...v, priceFrom: e.target.value }))}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="pf-pub">Публикация</Label>
            <select
              id="pf-pub"
              className="h-10 rounded-md border border-[var(--border)] bg-[var(--background)] px-3 text-sm"
              value={values.isPublished ? "1" : "0"}
              onChange={(e) => setValues((v) => ({ ...v, isPublished: e.target.value === "1" }))}
            >
              <option value="1">Опубликован</option>
              <option value="0">Скрыт</option>
            </select>
          </div>
        </div>

        <div className="grid gap-2">
          <Label htmlFor="pf-imgs">Фото (URL, по одному в строке)</Label>
          <Textarea
            id="pf-imgs"
            rows={5}
            value={values.imagesText}
            onChange={(e) => setValues((v) => ({ ...v, imagesText: e.target.value }))}
          />
          <div className="flex flex-wrap items-center gap-3">
            <Input
              type="file"
              accept="image/jpeg,image/png,image/webp,application/pdf"
              onChange={async (e) => {
                const f = e.target.files?.[0];
                if (!f) return;
                try {
                  const url = await uploadFile(f);
                  setValues((v) => ({
                    ...v,
                    imagesText: v.imagesText ? `${v.imagesText.trimEnd()}\n${url}` : url,
                  }));
                  toast.success("Файл загружен");
                } catch (err) {
                  toast.error(err instanceof Error ? err.message : "Ошибка");
                } finally {
                  e.target.value = "";
                }
              }}
            />
            <span className="text-xs text-[var(--muted-foreground)]">Файлы сохраняются в каталог public/uploads</span>
          </div>
        </div>

        <div className="grid gap-2">
          <Label htmlFor="pf-specs">Характеристики (каждая строка: Ключ: Значение)</Label>
          <Textarea
            id="pf-specs"
            rows={6}
            value={values.specsText}
            onChange={(e) => setValues((v) => ({ ...v, specsText: e.target.value }))}
          />
        </div>

        <div className="flex flex-wrap gap-3">
          <Button type="button" onClick={save} disabled={loading}>
            {loading ? <Loader2 className="animate-spin" /> : null}
            Сохранить
          </Button>
          <Button type="button" variant="outline" onClick={() => router.push("/admin/products")}>
            Назад
          </Button>
        </div>
      </div>
    </div>
  );
}
