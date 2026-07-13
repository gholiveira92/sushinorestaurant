import { reviews } from "@/lib/site-data";

export default function Reviews() {
  return (
    <section id="avaliacoes" className="relative bg-ink py-28">
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs tracking-[0.3em] text-gold uppercase">Quem já provou</span>
          <h2 className="font-display mt-4 text-4xl text-paper sm:text-5xl">
            Avaliado por quem mais entende: você
          </h2>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {reviews.map((r, i) => (
            <div
              key={r.source}
              className="rise-in flex flex-col rounded-2xl border border-paper/10 bg-ink-soft/60 p-8"
              style={{ animationDelay: `${i * 0.12}s` }}
            >
              <span className="font-display text-3xl text-gold">{r.rating}</span>
              <span className="mt-1 text-xs tracking-[0.2em] text-paper/50 uppercase">
                {r.source}
              </span>
              <p className="mt-6 text-sm leading-relaxed text-paper/70">&ldquo;{r.quote}&rdquo;</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
