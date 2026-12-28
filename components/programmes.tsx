"use client";

import Image from "next/image";
import { Clock, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { SectionHeading } from "@/components/section-heading";

const toneClasses = {
  accent: "bg-accent text-accent-foreground",
  leaf: "bg-leaf text-leaf-foreground",
  primary: "bg-primary text-primary-foreground",
} as const;

const programmes: {
  title: string;
  ageGroup: string;
  duration: string;
  description: string;
  image: string;
  alt: string;
  tone: keyof typeof toneClasses;
}[] = [
  {
    title: "Playgroup",
    ageGroup: "1.5 - 2.5 yrs",
    duration: "3 hrs / day",
    description: "Sensory play and simple motor activities that turn curiosity into joyful first steps of learning.",
    image: "/slider/coloring-lion-1.jpg",
    alt: "Children colouring at bright desks beside a lion mural",
    tone: "accent",
  },
  {
    title: "Nursery",
    ageGroup: "2.5 - 3.5 yrs",
    duration: "3 hrs / day",
    description: "Language, social skills and early literacy built through songs, stories and creative play.",
    image: "/slider/numbers.jpg",
    alt: "Three children smiling in front of a numbers chart",
    tone: "leaf",
  },
  {
    title: "LKG",
    ageGroup: "3.5 - 4.5 yrs",
    duration: "4 hrs / day",
    description: "Reading readiness and hands-on concepts that help children grow mentally and emotionally.",
    image: "/slider/body-parts.jpg",
    alt: "Two children holding a handmade body parts chart",
    tone: "primary",
  },
  {
    title: "UKG",
    ageGroup: "4.5 - 5.5 yrs",
    duration: "4 hrs / day",
    description: "A complete school-readiness curriculum that gives a confident start to primary classes.",
    image: "/slider/smart-screen.jpg",
    alt: "Girl watching a lesson on the smart screen",
    tone: "accent",
  },
];

const primaryPoints = [
  "Smart digital classrooms",
  "Trained and caring teachers",
  "Focus on overall development",
  "Learning with fun and discipline",
  "Robotics & Science activities",
];

export function Programmes() {
  const [sectionRef, isInView] = useScrollAnimation<HTMLElement>(0.05);

  return (
    <section ref={sectionRef} id="programmes" aria-labelledby="programmes-title" className="bg-background py-20 md:py-28">
      <div className="container mx-auto flex flex-col gap-14 px-4">
        <SectionHeading
          id="programmes-title"
          eyebrow="Our Programmes"
          title="Learning paths for"
          highlight="every age"
          description="Specially designed programmes so each child learns at the right pace for their stage."
        />

        <ul className={`reveal grid gap-6 sm:grid-cols-2 lg:grid-cols-4 ${isInView ? "in-view" : ""}`}>
          {programmes.map((programme) => (
            <li
              key={programme.title}
              className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-card transition-shadow duration-300 hover:shadow-xl"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={programme.image}
                  alt={programme.alt}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span
                  className={`absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-bold ${toneClasses[programme.tone]}`}
                >
                  {programme.ageGroup}
                </span>
              </div>
              <div className="flex flex-1 flex-col gap-3 p-6">
                <h3 className="font-display text-2xl font-semibold text-foreground">{programme.title}</h3>
                <p className="flex-1 text-sm leading-relaxed text-muted-foreground">{programme.description}</p>
                <p className="flex items-center gap-2 border-t border-border pt-4 text-sm font-bold text-foreground">
                  <Clock className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                  {programme.duration}
                </p>
              </div>
            </li>
          ))}
        </ul>

        <div className="grid overflow-hidden rounded-[2rem] bg-primary text-primary-foreground md:grid-cols-2">
          <div className="flex flex-col items-start gap-6 p-8 md:p-12">
            <span className="rounded-full bg-accent px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-accent-foreground">
              Primary Education
            </span>
            <h3 className="font-display text-3xl font-semibold leading-tight text-balance md:text-4xl">
              Class 1st to <span className="marker marker-on-dark">8th</span>
            </h3>
            <p className="leading-relaxed text-primary-foreground/80 md:text-lg">
              The learning journey continues with personal attention for every child and a balance of academics,
              activities and values.
            </p>
            <ul className="grid w-full gap-3 sm:grid-cols-2">
              {primaryPoints.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                  <span className="font-semibold">{item}</span>
                </li>
              ))}
            </ul>
            <Button
              asChild
              size="lg"
              className="h-12 rounded-full bg-accent px-7 font-bold text-accent-foreground hover:bg-accent/90"
            >
              <a href="#contact">
                Enquire About Admissions
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </Button>
          </div>
          <div className="relative min-h-72 md:min-h-full">
            <Image
              src="/slider/independence-stage.jpg"
              alt="Student speaking confidently on stage during Independence Day"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
