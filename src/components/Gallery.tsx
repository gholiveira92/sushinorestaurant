import Image from "next/image";

const photos = [
  { src: "/gallery/sushi-sashimi.jpg", label: "Sushi & Sashimi", span: "sm:row-span-2" },
  { src: "/gallery/hot-roll.jpg", label: "Jyo" },
  { src: "/gallery/drinks.jpg", label: "Drinks especiais" },
  { src: "/gallery/karaage.jpg", label: "Karaage crocante" },
  { src: "/gallery/mesa-completa.jpg", label: "Mesa completa", span: "sm:row-span-2" },
  { src: "/gallery/sobremesa.jpg", label: "Sobremesa" },
];

export default function Gallery() {
  return (
    <section id="galeria" className="relative bg-ink-soft py-28">
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs tracking-[0.3em] text-gold uppercase">Galeria</span>
          <h2 className="font-display mt-4 text-4xl text-paper sm:text-5xl">
            Um gostinho do que te espera
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-4 [grid-auto-rows:11rem] sm:grid-cols-3 sm:[grid-auto-rows:14rem]">
          {photos.map((photo) => (
            <div
              key={photo.src}
              className={`group relative overflow-hidden rounded-xl border border-paper/10 ${photo.span ?? ""}`}
            >
              <Image
                src={photo.src}
                alt={`${photo.label} — Sushino Restaurant`}
                fill
                sizes="(max-width: 640px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
              <span className="absolute bottom-3 left-4 text-xs tracking-wide text-paper uppercase">
                {photo.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
