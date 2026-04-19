"use client";

import { useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function CustomOrderForm() {
  const searchParams = useSearchParams();
  const productHint = searchParams.get("product");

  const [loading, setLoading] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [projectDescription, setProjectDescription] = useState(() =>
    productHint ? `Вариант на базе позиции каталога: ${productHint}\n\n` : "",
  );
  const [dimensions, setDimensions] = useState("");
  const [material, setMaterial] = useState("");
  const [coating, setCoating] = useState("");
  const [quantity, setQuantity] = useState("");
  const [deadline, setDeadline] = useState("");
  const [message, setMessage] = useState("");
  const filesRef = useRef<HTMLInputElement>(null);

  const hint = useMemo(() => productHint, [productHint]);

  async function submit() {
    setLoading(true);
    try {
      const fd = new FormData();
      fd.set("type", "CUSTOM");
      fd.set("name", name);
      fd.set("phone", phone);
      fd.set("email", email);
      fd.set("message", message);
      fd.set("projectDescription", projectDescription);
      fd.set("dimensions", dimensions);
      fd.set("material", material);
      fd.set("coating", coating);
      fd.set("quantity", quantity);
      fd.set("deadline", deadline);

      const files = filesRef.current?.files;
      if (files) {
        for (const f of Array.from(files)) {
          fd.append("files", f);
        }
      }

      const res = await fetch("/api/leads", { method: "POST", body: fd });
      const data = (await res.json().catch(() => null)) as { error?: string } | null;
      if (!res.ok) {
        throw new Error(data?.error || "Не удалось отправить");
      }
      toast.success("Заявка отправлена — свяжемся для уточнений.");
      setName("");
      setPhone("");
      setEmail("");
      setProjectDescription(hint ? `Вариант на базе позиции каталога: ${hint}\n\n` : "");
      setDimensions("");
      setMaterial("");
      setCoating("");
      setQuantity("");
      setDeadline("");
      setMessage("");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Ошибка отправки");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid gap-5">
      {hint ? (
        <div className="rounded-xl border border-[var(--border)] bg-[color-mix(in_oklab,var(--accent)_10%,transparent)] p-4 text-sm text-[var(--foreground)]">
          Вы открыли форму для варианта на основе позиции <span className="font-semibold">{hint}</span>. Дополните
          описание и приложите материалы.
        </div>
      ) : null}

      <div className="grid gap-2 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="co-name">Имя</Label>
          <Input id="co-name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="co-phone">Телефон</Label>
          <Input id="co-phone" value={phone} onChange={(e) => setPhone(e.target.value)} inputMode="tel" />
        </div>
      </div>

      <div className="grid gap-2">
        <Label htmlFor="co-email">Email (необязательно)</Label>
        <Input id="co-email" value={email} onChange={(e) => setEmail(e.target.value)} type="email" />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="co-desc">Описание проекта</Label>
        <Textarea
          id="co-desc"
          value={projectDescription}
          onChange={(e) => setProjectDescription(e.target.value)}
          minLength={10}
          rows={6}
        />
      </div>

      <div className="grid gap-2 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="co-dim">Размеры / проёмы</Label>
          <Input id="co-dim" value={dimensions} onChange={(e) => setDimensions(e.target.value)} />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="co-qty">Количество</Label>
          <Input id="co-qty" value={quantity} onChange={(e) => setQuantity(e.target.value)} />
        </div>
      </div>

      <div className="grid gap-2 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="co-mat">Материал / толщина</Label>
          <Input id="co-mat" value={material} onChange={(e) => setMaterial(e.target.value)} />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="co-coat">Покрытие / цвет</Label>
          <Input id="co-coat" value={coating} onChange={(e) => setCoating(e.target.value)} />
        </div>
      </div>

      <div className="grid gap-2">
        <Label htmlFor="co-deadline">Желаемые сроки</Label>
        <Input id="co-deadline" value={deadline} onChange={(e) => setDeadline(e.target.value)} />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="co-msg">Комментарий</Label>
        <Textarea id="co-msg" value={message} onChange={(e) => setMessage(e.target.value)} rows={3} />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="co-files">Чертёж / фото / эскиз (JPG, PNG, WebP, PDF, до 8 МБ каждый)</Label>
        <Input
          id="co-files"
          ref={filesRef}
          type="file"
          multiple
          accept="image/jpeg,image/png,image/webp,application/pdf"
        />
      </div>

      <Button
        type="button"
        onClick={submit}
        disabled={loading || name.trim().length < 2 || phone.trim().length < 6 || projectDescription.trim().length < 10}
      >
        {loading ? <Loader2 className="animate-spin" /> : null}
        Отправить заявку
      </Button>
    </div>
  );
}
