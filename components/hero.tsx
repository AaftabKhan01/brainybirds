import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Bot, MonitorSmartphone, Phone, Stethoscope, ArrowRight } from "lucide-react";

const highlights = [
  { icon: Bot, label: "Robotics & Science" },
  { icon: MonitorSmartphone, label: "Smart Classrooms" },
  { icon: Stethoscope, label: "Monthly Checkups" },
];

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="relative overflow-hidden bg-background py-16 md:py-24">
      <div className="container mx-auto grid items-center gap-14 px-4 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col items-start gap-6">
          <span className="animate-slide-up inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-leaf" aria-hidden="true" />
            Play Group to 8th Class &middot; Shivpuri &middot; On CBSE pattern
          </span>

          <h1
            id="hero-title"
            className="animate-slide-up animation-delay-100 font-display text-4xl font-semibold leading-[1.08] text-foreground text-balance sm:text-5xl lg:text-6xl"
          >
            Welcome to <span className="marker">Brainy Birds</span> School
          </h1>

          <p className="animate-slide-up animation-delay-200 max-w-lg text-base leading-relaxed text-muted-foreground text-pretty md:text-lg">
            We help your child learn and grow in a happy, safe environment. From Play Group to 8th Class, we make
            learning fun while building confidence and good habits.
          </p>

          <div className="animate-slide-up animation-delay-300 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Button
              asChild
              size="lg"
              className="h-12 rounded-full bg-primary px-7 text-base font-bold text-primary-foreground hover:bg-primary/90"
            >
              <a href="#contact">
                Enroll Now
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-12 rounded-full border-2 border-primary/15 bg-card px-7 text-base font-bold text-primary hover:bg-secondary"
            >
              <a href="tel:+919827356188">
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call 9827356188
              </a>
            </Button>
          </div>

          <ul className="animate-slide-up animation-delay-400 grid w-full grid-cols-1 gap-3 pt-2 sm:grid-cols-3">
            {highlights.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent/25 text-primary">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="text-sm font-bold text-foreground">{label}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="animate-fade-in animation-delay-200 relative mx-auto w-full max-w-md pb-10 sm:max-w-lg lg:max-w-none">
          <div className="ml-auto w-[78%] rotate-2 overflow-hidden rounded-3xl border-8 border-card shadow-2xl">
            <Image
              src="/admission-poster.jpg"
              alt="Brainy Birds School admissions open poster"
              width={800}
              height={1200}
              sizes="(min-width: 1024px) 40vw, 80vw"
              className="h-auto w-full"
              priority
            />
          </div>

          <figure
            className="polaroid animate-float-slow absolute bottom-0 left-0 w-[44%]"
            style={{ ["--tilt" as string]: "-6deg" }}
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-md">
              <Image
                src="/slider/welcome-cheer.jpg"
                alt="Students cheering with raised hands"
                fill
                sizes="(min-width: 1024px) 20vw, 40vw"
                className="object-cover"
              />
            </div>
            <figcaption className="pt-2 text-center font-display text-sm font-medium text-foreground sm:text-base">
              Happy mornings
            </figcaption>
          </figure>

          <div className="absolute left-[6%] top-[8%] flex items-center gap-2 rounded-2xl bg-leaf px-4 py-3 text-leaf-foreground shadow-lg">
            <span className="font-display text-2xl font-semibold leading-none">10+</span>
            <span className="text-xs font-bold leading-tight">
              Caring
              <br />
              teachers
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
