import Link from "next/link";
import { reviews, rodizioPricing, whatsappLink } from "@/lib/site-data";

export default function RodizioPricing() {
  return (
    <section id="rodizio" className="relative overflow-hidden bg-ink-soft py-28">
      <span
        aria-hidden
        className="kanji-watermark pointer-events-none absolute -left-16 -top-10 select-none text-[14rem] sm:text-[18rem]"
      >
        祭
      </span>

      <div className="relative mx-auto max-w-6xl px-6 sm:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs tracking-[0.3em] text-gold uppercase">Rodízio completo</span>
          <h2 className="font-display mt-4 text-4xl text-paper sm:text-5xl">
            Um preço para cada dia da semana
          </h2>
          <p className="mt-5 text-paper/65">
            Bebida e sobremesa já estão inclusas em todos os rodízios. Terça e quarta têm
            condições especiais.
          </p>
          <div className="mt-6 inline-flex items-center gap-3 text-gold">
            <span className="font-display text-base">
              ★ {reviews[0].rating} {reviews[0].source}
            </span>
            <span className="h-3.5 w-px bg-paper/20" />
            <span className="font-display text-base">
              ★ {reviews[1].rating} {reviews[1].source}
            </span>
          </div>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {rodizioPricing.map((item, i) => (
            <div
              key={item.day}
              className={`rise-in relative flex flex-col rounded-2xl border p-8 ${
                item.highlight
                  ? "border-gold/50 bg-gradient-to-b from-red/15 to-transparent"
                  : "border-paper/10 bg-ink/40"
              }`}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              {item.highlight && (
                <span className="absolute -top-3 left-8 rounded-full bg-red px-3 py-1 text-[10px] tracking-wide text-paper uppercase">
                  Promoção
                </span>
              )}
              <span className="text-sm tracking-wide text-paper/60">{item.day}</span>
              <span className="font-display mt-1 text-lg text-gold">{item.label}</span>
              <div className="mt-6 flex items-baseline gap-1">
                <span className="text-sm text-paper/60">R$</span>
                <span className="font-display text-4xl text-paper">{item.price}</span>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-paper/55">{item.note}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 flex justify-center">
          <Link
            href={whatsappLink("Olá! Gostaria de reservar uma mesa no rodízio do Sushino.")}
            target="_blank"
            className="inline-flex items-center gap-2 rounded-full bg-red px-8 py-4 text-sm font-medium text-paper transition-transform hover:scale-[1.03] hover:bg-red-bright"
          >
            Garantir minha mesa
          </Link>
        </div>
      </div>
    </section>
  );
}
