import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import RodizioPricing from "@/components/RodizioPricing";
import MenuHighlights from "@/components/MenuHighlights";
import Gallery from "@/components/Gallery";
import Reviews from "@/components/Reviews";
import Location from "@/components/Location";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

export const revalidate = 3600;

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <About />
        <RodizioPricing />
        <MenuHighlights />
        <Gallery />
        <Reviews />
        <Location />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
