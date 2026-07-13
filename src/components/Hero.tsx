import Image from "next/image";
import Link from "next/link";
import { getTodayRodizio, whatsappLink } from "@/lib/site-data";

export default function Hero() {
  const dayBanner = getTodayRodizio();

  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-ink pt-28 pb-16">
      <Image
        src="/gallery/mesa-completa.jpg"
        alt="Mesa completa do Sushino"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(100deg, rgba(18,14,13,0.97) 0%, rgba(18,14,13,0.88) 32%, rgba(18,14,13,0.45) 60%, rgba(18,14,13,0.15) 100%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: "linear-gradient(0deg, rgba(18,14,13,0.85) 0%, rgba(18,14,13,0) 30%)",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 sm:px-10">
        <div className="rise-in mb-6 inline-flex items-center gap-2 rounded-full border border-gold/40 px-4 py-1.5 text-xs tracking-[0.2em] text-gold uppercase">
          <span className="h-1.5 w-1.5 rounded-full bg-gold" />
          Santo Anastácio &mdash; SP
        </div>

        <h1
          className="rise-in font-display max-w-3xl text-5xl leading-[1.05] text-paper sm:text-7xl"
          style={{ animationDelay: "0.1s" }}
        >
          O melhor <span className="text-gold">rodízio japonês</span> da região
        </h1>

        <p
          className="rise-in mt-6 max-w-xl text-base text-paper/70 sm:text-lg"
          style={{ animationDelay: "0.25s" }}
        >
          Pratos feitos na hora, bebida e sobremesa inclusas. Todos os dias de terça a domingo,
          das 18h às 23h, servimos o Sushino direto na sua mesa.
        </p>

        <div
          className="rise-in mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
          style={{ animationDelay: "0.4s" }}
        >
          <Link
            href={whatsappLink("Olá! Gostaria de reservar uma mesa no Sushino.")}
            target="_blank"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-red px-8 py-4 text-sm font-medium tracking-wide text-paper transition-transform hover:scale-[1.03] hover:bg-red-bright"
          >
            Reservar mesa pelo WhatsApp
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
          <a
            href="#rodizio"
            className="inline-flex items-center justify-center rounded-full border border-paper/25 px-8 py-4 text-sm tracking-wide text-paper/85 transition-colors hover:border-gold hover:text-gold"
          >
            Ver preços do rodízio
          </a>
        </div>

        <div
          className="rise-in mt-14 inline-flex w-fit max-w-full flex-wrap items-center gap-x-4 gap-y-2 rounded-2xl border border-gold/50 bg-ink/55 px-6 py-4 backdrop-blur-md"
          style={{ animationDelay: "0.55s" }}
        >
          <span className="flex items-center gap-3">
            <span className="h-2.5 w-2.5 shrink-0 animate-pulse rounded-full bg-red-bright shadow-[0_0_0_3px_rgba(226,27,14,0.25)]" />
            <span className="text-sm whitespace-nowrap text-paper">{dayBanner.label}</span>
          </span>
          <span className="hidden h-5 w-px shrink-0 bg-paper/20 sm:block" />
          <span className="font-display shrink-0 text-xl whitespace-nowrap text-gold">
            {dayBanner.price}
          </span>
        </div>
      </div>
    </section>
  );
}
