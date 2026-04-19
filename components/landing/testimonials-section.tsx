import { Quote } from "lucide-react";

const items = [
  {
    who: "УК / капремонт подъездов",
    text: "Нужны были технические двери и узлы под типовой проект. Сроки выдержали, монтаж без переделок — приняли с первого раза.",
  },
  {
    who: "Подрядчик благоустройства",
    text: "Секционный забор и ворота на парковку — помогли с замером, краска по RAL совпала с фасадом. Рекомендуем как производство «без сюрпризов».",
  },
  {
    who: "Частный заказчик",
    text: "Козырёк и лестница на второй этаж по эскизу. Объяснили по узлам, сделали аккуратно, что редкость для металлических работ.",
  },
];

export function TestimonialsSection() {
  return (
    <section className="border-b border-[var(--border)] bg-[color-mix(in_oklab,var(--foreground)_3%,transparent)] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl space-y-3">
          <h2 className="font-display text-3xl font-semibold tracking-wide sm:text-4xl">Отзывы заказчиков</h2>
          <p className="text-[var(--muted-foreground)]">
            Работаем с управляющими компаниями, генподрядом и частными клиентами — важна предсказуемость и
            документы.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {items.map((t) => (
            <figure
              key={t.who}
              className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 shadow-sm"
            >
              <Quote className="h-6 w-6 text-[var(--accent)]" aria-hidden />
              <blockquote className="mt-4 text-sm leading-relaxed text-[var(--foreground)]">
                «{t.text}»
              </blockquote>
              <figcaption className="mt-4 text-xs font-semibold uppercase tracking-wide text-[var(--muted-foreground)]">
                {t.who}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
