import Link from "next/link";
import { site, whatsappLink } from "@/lib/site-data";
import { InstagramIcon, WhatsAppIcon } from "@/components/icons";

export default function Location() {
  const mapQuery = `Sushino Restaurant, ${site.address.street}, ${site.address.city}`;
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(mapQuery)}&z=17&output=embed`;

  return (
    <section id="local" className="relative bg-ink-soft py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 sm:px-10 md:grid-cols-2 md:gap-16">
        <div>
          <span className="text-xs tracking-[0.3em] text-gold uppercase">Onde estamos</span>
          <h2 className="font-display mt-4 text-4xl text-paper sm:text-5xl">
            Te esperamos em Santo Anastácio
          </h2>

          <dl className="mt-10 space-y-6 text-paper/75">
            <div>
              <dt className="text-xs tracking-wide text-gold uppercase">Endereço</dt>
              <dd className="mt-1">
                {site.address.street}
                <br />
                {site.address.city} &mdash; {site.address.zip}
              </dd>
            </div>
            <div>
              <dt className="text-xs tracking-wide text-gold uppercase">Horário</dt>
              <dd className="mt-1">{site.hours}</dd>
            </div>
            <div>
              <dt className="text-xs tracking-wide text-gold uppercase">Contato</dt>
              <dd className="mt-1">
                <a href={`tel:+${site.whatsappNumber}`} className="hover:text-gold">
                  {site.phoneDisplay}
                </a>
              </dd>
            </div>
          </dl>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href={whatsappLink("Olá! Gostaria de reservar uma mesa no Sushino.")}
              target="_blank"
              className="inline-flex items-center gap-2 rounded-full bg-red px-7 py-3.5 text-sm font-medium text-paper transition-transform hover:scale-[1.03] hover:bg-red-bright"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Reservar pelo WhatsApp
            </Link>
            <Link
              href={site.instagram}
              target="_blank"
              className="inline-flex items-center gap-2 rounded-full border border-paper/25 px-7 py-3.5 text-sm text-paper/85 transition-colors hover:border-gold hover:text-gold"
            >
              <InstagramIcon className="h-4 w-4" />
              Ver Instagram
            </Link>
          </div>
        </div>

        <div className="min-h-[320px] overflow-hidden rounded-2xl border border-paper/10">
          <iframe
            title="Localização do Sushino Restaurant"
            src={mapSrc}
            className="h-full min-h-[320px] w-full grayscale invert-[92%] contrast-[90%]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
