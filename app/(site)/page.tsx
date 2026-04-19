import { AdvantagesSection } from "@/components/landing/advantages-section";
import { CategoriesStrip } from "@/components/landing/categories-strip";
import { GallerySection } from "@/components/landing/gallery-section";
import { HeroSection } from "@/components/landing/hero-section";
import { PopularProducts } from "@/components/landing/popular-products";
import { TestimonialsSection } from "@/components/landing/testimonials-section";
import { QuickQuoteForm } from "@/components/forms/quick-quote-form";

export const dynamic = "force-dynamic";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AdvantagesSection />
      <GallerySection />
      <CategoriesStrip />
      <PopularProducts />
      <TestimonialsSection />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-10 rounded-3xl border border-[var(--border)] bg-[var(--card)] p-8 shadow-sm sm:p-10 lg:grid-cols-2">
            <div className="space-y-3">
              <h2 className="font-display text-3xl font-semibold tracking-wide sm:text-4xl">Быстрый расчёт</h2>
              <p className="text-[var(--muted-foreground)]">
                Оставьте контакты и кратко опишите задачу — перезвоним, уточним узлы и подготовим ориентир по срокам и
                стоимости.
              </p>
              <ul className="mt-4 space-y-2 text-sm text-[var(--muted-foreground)]">
                <li>• Двери / заборы / ограждения кровли / нестандарт</li>
                <li>• Нужны размеры проёма, адрес объекта, желаемое покрытие</li>
              </ul>
            </div>
            <QuickQuoteForm />
          </div>
        </div>
      </section>
    </>
  );
}
