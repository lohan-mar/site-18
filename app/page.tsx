import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Marquee } from "@/components/marquee";
import { Services } from "@/components/services";
import { Portfolio } from "@/components/portfolio";
import { TechStack } from "@/components/tech-stack";
import { Process } from "@/components/process";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <Marquee />
      <Services />
      <Portfolio />
      <TechStack />
      <Process />
      <Contact />
      <Footer />
    </main>
  );
}
