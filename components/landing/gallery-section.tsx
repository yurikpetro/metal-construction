import Image from "next/image";

const shots = [
  {
    src: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&w=1400&q=80",
    alt: "Секционное ограждение",
  },
  {
    src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80",
    alt: "Металлические конструкции на объекте",
  },
  {
    src: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1400&q=80",
    alt: "Производственный цех",
  },
  {
    src: "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1400&q=80",
    alt: "Кровельные работы и ограждения",
  },
  {
    src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1400&q=80",
    alt: "Металлические двери и ворота",
  },
  {
    src: "https://images.unsplash.com/photo-1504307651254-3560f948cc1d?auto=format&fit=crop&w=1400&q=80",
    alt: "Сварка конструкций",
  },
];

export function GallerySection() {
  return (
    <section className="border-b border-[var(--border)] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-display text-3xl font-semibold tracking-wide sm:text-4xl">Готовые работы</h2>
            <p className="text-[var(--muted-foreground)]">
              Фрагменты реальных объектов: благоустройство, ограждения, входные группы и кровельные решения.
            </p>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
          {shots.map((s) => (
            <div
              key={s.src}
              className="relative aspect-[4/3] overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--card)]"
            >
              <Image src={s.src} alt={s.alt} fill className="object-cover" sizes="(max-width: 768px) 50vw, 33vw" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
