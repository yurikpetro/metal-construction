import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-[var(--border)]">
      <div className="absolute inset-0 bg-industrial-grid" aria-hidden />
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24">
        <div className="space-y-6">
          <p className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[color-mix(in_oklab,var(--foreground)_6%,transparent)] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[var(--muted-foreground)]">
            производство • контроль качества • монтаж
          </p>
          <h1 className="font-display text-4xl font-semibold leading-[1.05] tracking-wide sm:text-5xl lg:text-6xl">
            Металлоконструкции для ЖК и частного строительства.{" "}
            <span className="text-gradient-weld">От стандарта до индивидуального проекта.</span>
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-[var(--muted-foreground)]">
            Двери для капремонта, заборы и ограждения, элементы кровли и изделия на заказ. Собственный цех,
            аккуратная сварка, порошковая покраска и сопровождение монтажа.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button asChild size="lg" className="text-base">
              <Link href="/catalog">Посмотреть каталог</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="text-base">
              <Link href="/custom">Заказать по индивидуальному проекту</Link>
            </Button>
          </div>
          <dl className="grid grid-cols-2 gap-4 pt-4 text-sm sm:grid-cols-3">
            <div className="rounded-lg border border-[var(--border)] bg-[color-mix(in_oklab,var(--foreground)_4%,transparent)] p-4">
              <dt className="text-[var(--muted-foreground)]">Сроки</dt>
              <dd className="font-display text-2xl font-semibold">от 10 дней</dd>
            </div>
            <div className="rounded-lg border border-[var(--border)] bg-[color-mix(in_oklab,var(--foreground)_4%,transparent)] p-4">
              <dt className="text-[var(--muted-foreground)]">Покрытие</dt>
              <dd className="font-display text-2xl font-semibold">RAL</dd>
            </div>
            <div className="col-span-2 rounded-lg border border-[var(--border)] bg-[color-mix(in_oklab,var(--foreground)_4%,transparent)] p-4 sm:col-span-1">
              <dt className="text-[var(--muted-foreground)]">Контроль</dt>
              <dd className="font-display text-2xl font-semibold">в цеху</dd>
            </div>
          </dl>
        </div>

        <div className="relative">
          <div className="absolute -inset-6 rounded-[2rem] bg-[radial-gradient(circle_at_30%_20%,rgb(251_191_36/0.35),transparent_55%),radial-gradient(circle_at_80%_60%,rgb(234_88_12/0.25),transparent_50%)] blur-2xl" />
          <div className="relative overflow-hidden rounded-[1.75rem] border border-[var(--border)] shadow-2xl shadow-black/40">
            <Image
              src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=1600&q=80"
              alt="Сварочные работы и металлоконструкции"
              width={1200}
              height={900}
              priority
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[rgb(11_12_15/0.92)] to-transparent p-6">
              <p className="text-sm text-[var(--muted-foreground)]">
                Реальные объекты: капремонт подъездов, дворовые территории, кровельные ограждения.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
