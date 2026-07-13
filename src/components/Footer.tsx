import Image from "next/image";
import { site } from "@/lib/site-data";

export default function Footer() {
  return (
    <footer className="border-t border-paper/10 bg-ink py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 text-center text-xs text-paper/45 sm:flex-row sm:justify-between sm:px-10 sm:text-left">
        <Image src="/logo.png" alt="Sushino Restaurant" width={614} height={616} className="h-10 w-10" />
        <p>
          {site.address.street}, {site.address.city} &mdash; CNPJ 54.514.600/0001-05
        </p>
        <p>&copy; {new Date().getFullYear()} Sushino Restaurant. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}
