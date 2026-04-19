"use client";

import { useState } from "react";
import type { LeadStatus } from "@prisma/client";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";

const LABELS: Record<LeadStatus, string> = {
  NEW: "новая",
  IN_PROGRESS: "в работе",
  DONE: "выполнена",
  CANCELLED: "отменена",
};

export function LeadStatusSelect({ leadId, value }: { leadId: string; value: LeadStatus }) {
  const [loading, setLoading] = useState(false);
  const [current, setCurrent] = useState<LeadStatus>(value);

  async function change(next: LeadStatus) {
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/leads/${leadId}`, {
        method: "PATCH",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ status: next }),
      });
      const data = (await res.json().catch(() => null)) as { error?: string } | null;
      if (!res.ok) {
        throw new Error(data?.error || "Не удалось обновить");
      }
      setCurrent(next);
      toast.success("Статус обновлён");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Ошибка");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="inline-flex items-center gap-2">
      <select
        className="h-9 rounded-md border border-[var(--border)] bg-[var(--background)] px-2 text-sm"
        value={current}
        disabled={loading}
        onChange={(e) => change(e.target.value as LeadStatus)}
      >
        {(Object.keys(LABELS) as LeadStatus[]).map((k) => (
          <option key={k} value={k}>
            {LABELS[k]}
          </option>
        ))}
      </select>
      {loading ? <Loader2 className="h-4 w-4 animate-spin text-[var(--muted-foreground)]" /> : null}
    </div>
  );
}
