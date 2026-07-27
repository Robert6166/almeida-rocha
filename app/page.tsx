import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import { InlineCta } from "@/components/InlineCta";
import AboutSticky from "@/components/AboutSticky";
import PracticeAreas from "@/components/PracticeAreas";
import Testimonials from "@/components/Testimonials";
import FinalCta from "@/components/FinalCta";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <InlineCta
          text="Tire suas dúvidas sem compromisso"
          cta="Fale no WhatsApp"
          tone="dark"
        />
        <AboutSticky />
        <InlineCta
          text="Atendimento rápido e sem burocracia"
          cta="Chamar agora"
          tone="light"
        />
        <PracticeAreas />
        <Testimonials />
        <InlineCta
          text="Está com uma dúvida jurídica? Fale direto com o escritório"
          cta="Falar no WhatsApp"
          tone="dark"
        />
        <FinalCta />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
