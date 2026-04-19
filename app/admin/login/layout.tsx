import { Suspense } from "react";

export default function AdminLoginLayout({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={<div className="p-8 text-sm text-[var(--muted-foreground)]">Загрузка…</div>}>{children}</Suspense>;
}
