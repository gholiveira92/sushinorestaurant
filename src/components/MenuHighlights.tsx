import Image from "next/image";
import Link from "next/link";
import { menuHighlights, site } from "@/lib/site-data";

export default function MenuHighlights() {
  return (
    <section id="cardapio" className="relative bg-ink py-28">
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs tracking-[0.3em] text-gold uppercase">Além do rodízio</span>
            <h2 className="font-display mt-4 text-4xl text-paper sm:text-5xl">
              Destaques do cardápio à la carte
            </h2>
          </div>
          <Link
            href={site.menuUrl}
            target="_blank"
            className="inline-flex items-center gap-2 text-sm tracking-wide text-gold underline underline-offset-4 hover:text-gold-soft"
          >
            Ver cardápio completo e delivery →
          </Link>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {menuHighlights.map((item, i) => {
            const isLast = i === menuHighlights.length - 1 && menuHighlights.length % 2 === 1;
            return (
              <Link
                key={item.name}
                href={item.url}
                target="_blank"
                className={`group overflow-hidden rounded-2xl border border-paper/10 bg-ink-soft transition-colors hover:border-gold/30 ${
                  isLast ? "sm:col-span-2 sm:flex sm:items-stretch" : ""
                }`}
              >
                <div
                  className={`relative overflow-hidden ${
                    isLast ? "aspect-[4/3] sm:aspect-auto sm:h-72 sm:w-2/5 sm:shrink-0" : "aspect-[4/3]"
                  }`}
                >
                  <Image
                    src={item.image}
                    alt={`${item.name} — Sushino Restaurant`}
                    fill
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-soft via-transparent to-transparent sm:hidden" />
                  <span className="absolute top-4 left-4 rounded-full border border-gold/50 bg-ink/70 px-3 py-1 text-[10px] tracking-wide text-gold uppercase">
                    {item.tag}
                  </span>
                  <span className="font-display absolute top-4 right-4 rounded-full bg-ink/70 px-3 py-1 text-sm text-paper">
                    R$ {item.price}
                  </span>
                </div>
                <div className="flex flex-col justify-center p-6">
                  <h3 className="font-display text-2xl text-paper">{item.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-paper/60">{item.desc}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs tracking-wide text-gold uppercase">
                    Pedir no cardápio
                    <span className="transition-transform group-hover:translate-x-1">→</span>
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
