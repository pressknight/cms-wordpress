import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { LogoMarquee } from "@/components/site/LogoMarquee";
import { Stats } from "@/components/site/Stats";
import { Services } from "@/components/site/Services";
import { Portfolio } from "@/components/site/Portfolio";
import { WhyUs } from "@/components/site/WhyUs";
import { Process } from "@/components/site/Process";
import { Testimonials } from "@/components/site/Testimonials";
import { Team } from "@/components/site/Team";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Ai PressKnight — Premium Web Development Studio" },
      {
        name: "description",
        content:
          "Ai PressKnight is a boutique web development studio crafting premium, high-performance websites for ambitious brands. Strategy, design, engineering — done right.",
      },
      { property: "og:title", content: "Ai PressKnight — Premium Web Development Studio" },
      {
        property: "og:description",
        content: "Award-worthy websites engineered for ambitious brands.",
      },
    ],
  }),
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <Hero />
        <LogoMarquee />
        <Stats />
        <Services />
        <Portfolio />
        <WhyUs />
        <Process />
        <Testimonials />
        <Team />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
