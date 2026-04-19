import { Flame, Hammer, ShieldCheck, Truck } from "lucide-react";

const items = [
  {
    title: "Качество сварки",
    text: "Контроль швов, геометрии и фурнитуры до отгрузки. Работаем по согласованным узлам и стандартам.",
    icon: Hammer,
  },
  {
    title: "Собственное производство",
    text: "Полный цикл: раскрой, сварка, зачистка, покраска. Прозрачные сроки без «перекладывания» на сторону.",
    icon: ShieldCheck,
  },
  {
    title: "Сроки и дисциплина",
    text: "Планируем загрузку цеха и поставки материалов. Для ЖК — понимаем регламенты и графики работ.",
    icon: Flame,
  },
  {
    title: "Доставка и монтаж",
    text: "Доставка по региону, выезд бригады на монтаж и пуско-наладку — по договору и техническому заданию.",
    icon: Truck,
  },
];

export function AdvantagesSection() {
  return (
    <section className="border-b border-[var(--border)] bg-[color-mix(in_oklab,var(--foreground)_3%,transparent)] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl space-y-3">
          <h2 className="font-display text-3xl font-semibold tracking-wide sm:text-4xl">Почему нам доверяют</h2>
          <p className="text-[var(--muted-foreground)]">
            Для управляющих компаний, подрядчиков капремонта и частных заказчиков — предсказуемый результат и
            аккуратная реализация.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {items.map((x) => (
            <div
              key={x.title}
              className="group rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 shadow-sm transition-transform hover:-translate-y-0.5"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[color-mix(in_oklab,var(--accent)_22%,transparent)] text-[var(--accent-foreground)]">
                  <x.icon className="h-6 w-6" aria-hidden />
                </div>
                <div className="space-y-2">
                  <h3 className="font-display text-xl font-semibold">{x.title}</h3>
                  <p className="text-sm leading-relaxed text-[var(--muted-foreground)]">{x.text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
