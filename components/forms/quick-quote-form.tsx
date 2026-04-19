"use client";

import { useState } from "react";
import { LeadType } from "@prisma/client";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function QuickQuoteForm() {
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  async function submit() {
    setLoading(true);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          type: LeadType.QUICK_QUOTE,
          name,
          phone,
          email: email || undefined,
          message: message || undefined,
        }),
      });
      const data = (await res.json().catch(() => null)) as { error?: string } | null;
      if (!res.ok) {
        throw new Error(data?.error || "Не удалось отправить");
      }
      toast.success("Заявка отправлена.");
      setName("");
      setPhone("");
      setEmail("");
      setMessage("");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Ошибка отправки");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="grid gap-2 sm:col-span-1">
        <Label htmlFor="qq-name">Имя</Label>
        <Input id="qq-name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
      </div>
      <div className="grid gap-2 sm:col-span-1">
        <Label htmlFor="qq-phone">Телефон</Label>
        <Input
          id="qq-phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          inputMode="tel"
          autoComplete="tel"
        />
      </div>
      <div className="grid gap-2 sm:col-span-2">
        <Label htmlFor="qq-email">Email (необязательно)</Label>
        <Input
          id="qq-email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          type="email"
          autoComplete="email"
        />
      </div>
      <div className="grid gap-2 sm:col-span-2">
        <Label htmlFor="qq-msg">Что нужно произвести / сроки</Label>
        <Textarea id="qq-msg" value={message} onChange={(e) => setMessage(e.target.value)} />
      </div>
      <div className="sm:col-span-2">
        <Button
          type="button"
          className="w-full sm:w-auto"
          onClick={submit}
          disabled={loading || name.trim().length < 2 || phone.trim().length < 6}
        >
          {loading ? <Loader2 className="animate-spin" /> : null}
          Получить быстрый расчёт
        </Button>
      </div>
    </div>
  );
}
