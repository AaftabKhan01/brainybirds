import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { HeroSlider } from "@/components/hero-slider";
import { About } from "@/components/about";
import { Programmes } from "@/components/programmes";
import { WhyChooseUs } from "@/components/why-choose-us";
import { Gallery } from "@/components/gallery";
import { Notices } from "@/components/notices";
import { FAQ } from "@/components/faq";
import { Testimonials } from "@/components/testimonials";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { MobileActionBar } from "@/components/mobile-action-bar";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSlider />
      <Hero />
      <About />
      <Programmes />
      <WhyChooseUs />
      <Gallery />
      <Notices />
      <Testimonials />
      <FAQ />
      <Contact />
      <Footer />
      <MobileActionBar />
    </main>
  );
}
