"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function AdminLoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function submit() {
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = (await res.json().catch(() => null)) as { error?: string } | null;
      if (!res.ok) {
        throw new Error(data?.error || "Не удалось войти");
      }
      toast.success("Добро пожаловать");
      const from = searchParams.get("from") || "/admin";
      router.push(from);
      router.refresh();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Ошибка входа");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid min-h-screen place-items-center px-4 py-10">
      <Card className="w-full max-w-md border-[var(--border)] bg-[var(--card)]">
        <CardHeader>
          <CardTitle className="font-display text-2xl">Вход в админ-панель</CardTitle>
          <CardDescription>Только для сотрудников производства</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="adm-email">Email</Label>
            <Input
              id="adm-email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="username"
              type="email"
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="adm-pass">Пароль</Label>
            <Input
              id="adm-pass"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              autoComplete="current-password"
            />
          </div>
          <Button type="button" onClick={submit} disabled={loading || !email || !password}>
            {loading ? <Loader2 className="animate-spin" /> : null}
            Войти
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
