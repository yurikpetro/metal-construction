import { Suspense } from "react";

import { CustomOrderForm } from "@/components/forms/custom-order-form";

export const metadata = {
  title: "На заказ",
  description: "Индивидуальное изготовление металлоконструкций по проекту, эскизу или фото.",
};

export default function CustomPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <div className="space-y-3">
        <h1 className="font-display text-4xl font-semibold tracking-wide sm:text-5xl">Индивидуальный заказ</h1>
        <p className="text-[var(--muted-foreground)]">
          Опишите задачу, приложите фото/эскиз/чертёж — подготовим расчёт и предложим оптимальный конструктив и покрытие.
        </p>
      </div>

      <div className="mt-10 rounded-3xl border border-[var(--border)] bg-[var(--card)] p-6 sm:p-8">
        <Suspense fallback={<div className="text-sm text-[var(--muted-foreground)]">Загрузка формы…</div>}>
          <CustomOrderForm />
        </Suspense>
      </div>
    </div>
  );
}
