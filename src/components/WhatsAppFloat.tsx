import Link from "next/link";
import { whatsappLink } from "@/lib/site-data";
import { WhatsAppIcon } from "@/components/icons";

export default function WhatsAppFloat() {
  return (
    <Link
      href={whatsappLink("Olá! Gostaria de reservar uma mesa no Sushino.")}
      target="_blank"
      aria-label="Reservar pelo WhatsApp"
      className="float-slow fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-red shadow-lg shadow-black/40 transition-transform hover:scale-110 hover:bg-red-bright sm:bottom-8 sm:right-8"
    >
      <WhatsAppIcon className="h-7 w-7 text-paper" />
    </Link>
  );
}
