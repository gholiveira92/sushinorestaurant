import { differentiators } from "@/lib/site-data";

export default function About() {
  return (
    <section id="sobre" className="relative bg-ink py-28">
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="grid gap-12 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
          <div>
            <span className="text-xs tracking-[0.3em] text-gold uppercase">Sobre o Sushino</span>
            <h2 className="font-display mt-4 text-4xl leading-tight text-paper sm:text-5xl">
              Tradição japonesa,
              <br />
              tempero de Santo Anastácio
            </h2>
            <div className="divider-fish mt-8 w-24" />
            <p className="mt-8 text-paper/70 leading-relaxed">
              Todos os dias, de terça a domingo, abrimos as portas para servir um rodízio completo
              — do sashimi ao petit gateau — com o mesmo cuidado de quem prepara para a própria
              família. Aqui, cada peça é feita na hora, com o salmão fresco e o arroz no ponto
              certo.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {differentiators.map((item, i) => (
              <div
                key={item.title}
                className="rise-in rounded-2xl border border-paper/10 bg-ink-soft p-7"
                style={{ animationDelay: `${i * 0.12}s` }}
              >
                <span className="font-display text-3xl text-red-bright">{`0${i + 1}`}</span>
                <h3 className="font-display mt-4 text-xl text-paper">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-paper/65">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
