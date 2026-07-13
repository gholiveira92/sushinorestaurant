import Image from "next/image";
import Link from "next/link";
import { site, whatsappLink } from "@/lib/site-data";

const navItems = [
  { href: "#sobre", label: "Sobre" },
  { href: "#rodizio", label: "Rodízio" },
  { href: "#cardapio", label: "Cardápio" },
  { href: "#avaliacoes", label: "Avaliações" },
  { href: "#local", label: "Localização" },
];

export default function Header() {
  return (
    <header className="absolute top-0 left-0 right-0 z-40">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6 sm:px-10">
        <Image
          src="/logo.png"
          alt="Sushino Restaurant"
          width={614}
          height={616}
          priority
          className="h-12 w-12 sm:h-14 sm:w-14"
        />
        <nav className="hidden items-center gap-8 text-sm tracking-wide text-paper/80 md:flex">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="transition-colors hover:text-gold">
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            href={site.menuUrl}
            target="_blank"
            className="rounded-full border border-paper/25 px-3 py-2 text-xs font-medium tracking-wide text-paper/80 transition-colors hover:border-gold hover:text-gold sm:px-5 sm:text-sm"
          >
            Delivery
          </Link>
          <Link
            href={whatsappLink("Olá! Gostaria de reservar uma mesa no Sushino.")}
            target="_blank"
            className="rounded-full bg-red px-3 py-2 text-xs font-medium tracking-wide text-paper transition-colors hover:bg-red-bright sm:px-5 sm:text-sm"
          >
            Reservar
          </Link>
        </div>
      </div>
    </header>
  );
}
