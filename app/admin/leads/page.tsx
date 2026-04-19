import { LeadStatusSelect } from "@/components/admin/lead-status-select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

const TYPE_LABEL: Record<string, string> = {
  QUICK_QUOTE: "быстрый расчёт",
  PRODUCT: "товар",
  CUSTOM: "на заказ",
};

export default async function AdminLeadsPage() {
  const leads = await prisma.lead.findMany({
    orderBy: { createdAt: "desc" },
    include: { product: { select: { name: true, slug: true } } },
    take: 500,
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-semibold tracking-wide">Заявки</h1>
        <p className="mt-2 text-sm text-[var(--muted-foreground)]">
          Статусы: новая → в работе → выполнена. Письма — через Resend (если настроено).
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)]">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Дата</TableHead>
              <TableHead>Тип</TableHead>
              <TableHead>Контакт</TableHead>
              <TableHead>Товар</TableHead>
              <TableHead>Статус</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {leads.map((l) => (
              <TableRow key={l.id}>
                <TableCell className="whitespace-nowrap text-xs text-[var(--muted-foreground)]">
                  {l.createdAt.toLocaleString("ru-RU")}
                </TableCell>
                <TableCell className="text-sm">{TYPE_LABEL[l.type] ?? l.type}</TableCell>
                <TableCell className="min-w-[220px] text-sm">
                  <div className="font-semibold">{l.name}</div>
                  <div>{l.phone}</div>
                  {l.email ? <div className="text-[var(--muted-foreground)]">{l.email}</div> : null}
                </TableCell>
                <TableCell className="text-sm">
                  {l.product ? (
                    <span className="text-[var(--muted-foreground)]">{l.product.name}</span>
                  ) : (
                    <span className="text-[var(--muted-foreground)]">—</span>
                  )}
                </TableCell>
                <TableCell>
                  <LeadStatusSelect leadId={l.id} value={l.status} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
