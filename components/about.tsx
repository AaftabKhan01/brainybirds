"use client";

import { Baby, CheckCircle2, Drama, Rainbow, Target, Tent, type LucideIcon } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

const advantages = [
  "Trained and caring teachers",
  "Safe and colourful classrooms",
  "Smart digital classrooms",
  "Monthly medical checkups",
  "Robotics & Science activities",
  "Clean drinking water & hygiene care",
];

type Tile = {
  icon: LucideIcon;
  label: string;
  className: string;
  iconClassName: string;
};

const leftColumn: Tile[] = [
  {
    icon: Baby,
    label: "Play Group",
    className: "h-56 bg-leaf/20 md:h-72",
    iconClassName: "h-16 w-16 text-leaf md:h-20 md:w-20",
  },
  {
    icon: Drama,
    label: "Music, Dance & Drama",
    className: "h-44 bg-accent/25 md:h-52",
    iconClassName: "h-12 w-12 text-accent-foreground md:h-14 md:w-14",
  },
];

const rightColumn: Tile[] = [
  {
    icon: Tent,
    label: "Fun Activities",
    className: "h-40 bg-secondary md:h-48",
    iconClassName: "h-12 w-12 text-primary md:h-14 md:w-14",
  },
  {
    icon: Rainbow,
    label: "Creative Learning",
    className: "h-60 bg-primary/10 md:h-72",
    iconClassName: "h-14 w-14 text-primary md:h-16 md:w-16",
  },
];

function TileCard({ tile }: { tile: Tile }) {
  const Icon = tile.icon;
  return (
    <div
      className={`group flex flex-col items-center justify-center gap-3 rounded-3xl shadow-lg shadow-primary/5 transition-transform duration-300 hover:-translate-y-1 ${tile.className}`}
    >
      <Icon className={`${tile.iconClassName} transition-transform duration-300 group-hover:scale-110`} aria-hidden="true" strokeWidth={1.5} />
      <span className="font-display text-sm font-semibold text-foreground md:text-base">{tile.label}</span>
    </div>
  );
}

export function About() {
  const [sectionRef, isInView] = useScrollAnimation<HTMLElement>(0.1);

  return (
    <section ref={sectionRef} id="about" aria-labelledby="about-title" className="overflow-hidden bg-card py-20 md:py-28">
      <div
        className={`reveal container mx-auto grid items-center gap-12 px-4 lg:grid-cols-2 lg:gap-16 ${isInView ? "in-view" : ""}`}
      >
        <div className="relative">
          <span
            className="absolute -right-2 -top-6 h-20 w-20 rounded-full bg-accent/30 md:h-24 md:w-24"
            aria-hidden="true"
          />
          <span
            className="absolute -bottom-4 -left-4 h-12 w-12 rounded-full bg-secondary md:h-14 md:w-14"
            aria-hidden="true"
          />
          <div className="relative grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-4">
              {leftColumn.map((tile) => (
                <TileCard key={tile.label} tile={tile} />
              ))}
            </div>
            <div className="flex flex-col gap-4 pt-8">
              {rightColumn.map((tile) => (
                <TileCard key={tile.label} tile={tile} />
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <span className="w-fit rounded-full bg-leaf/15 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-leaf">
            About Us
          </span>
          <h2
            id="about-title"
            className="font-display text-4xl font-bold leading-tight text-balance text-foreground md:text-5xl"
          >
            Welcome to{" "}
            <span className="bg-gradient-to-r from-leaf to-accent bg-clip-text text-transparent">Brainy Birds</span>{" "}
            School
          </h2>

          <div className="flex flex-col gap-4 text-base leading-relaxed text-muted-foreground">
            <p className="text-pretty md:text-lg">
              Brainy Birds School is dedicated to nurturing bright minds from Play Group to 8th Class. We help your
              child learn and grow in a happy, safe environment while making learning fun and interesting.
            </p>
            <p className="text-pretty">
              Our caring teachers give personal attention to every child. We focus on overall child development
              through creative activities, robotics, science experiments, music, dance and drama, building confidence
              and good habits.
            </p>
            <div className="flex flex-wrap gap-4 rounded-2xl bg-secondary p-4">
              <div className="flex flex-col">
                <span className="text-xs font-bold uppercase text-muted-foreground">School ID</span>
                <span className="font-display text-lg font-semibold text-foreground">PS 124160</span>
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-bold uppercase text-muted-foreground">UDISE Code</span>
                <span className="font-display text-lg font-semibold text-foreground">23064102085</span>
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-bold uppercase text-muted-foreground">Affiliation</span>
                <span className="font-display text-lg font-semibold text-foreground">On CBSE pattern</span>
              </div>
            </div>
          </div>

          <ul className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
            {advantages.map((advantage) => (
              <li key={advantage} className="flex items-center gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-leaf/15">
                  <CheckCircle2 className="h-4 w-4 text-leaf" aria-hidden="true" />
                </span>
                <span className="font-semibold text-foreground">{advantage}</span>
              </li>
            ))}
          </ul>

          <figure className="flex flex-col gap-4 rounded-2xl border-l-4 border-leaf bg-accent/15 p-6">
            <blockquote className="italic leading-relaxed text-pretty text-foreground">
              {
                "\u201COur mission is to make learning simple and joyful, build creative and smart thinking, improve confidence and good habits, and help children grow mentally and emotionally with a strong foundation from the early years.\u201D"
              }
            </blockquote>
            <figcaption className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-leaf text-leaf-foreground">
                <Target className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="flex flex-col">
                <span className="font-bold text-foreground">Our Aims</span>
                <span className="text-sm text-muted-foreground">Nurturing Bright Minds</span>
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
