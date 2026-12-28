"use client";

import { useEffect, useState } from "react";
import { Star, Quote } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Mother of Aarav",
    content:
      "Brainy Birds has been wonderful for my son's development. The teachers are caring and I've seen tremendous growth in his confidence and social skills.",
  },
  {
    name: "Rahul Mehta",
    role: "Father of Anaya",
    content:
      "The focus on all-round development and the safe environment gives us complete peace of mind. Anaya loves going to school every day!",
  },
  {
    name: "Sneha Patel",
    role: "Mother of twins",
    content:
      "Managing twins was challenging, but Brainy Birds made it easier. The individual attention each child receives is remarkable.",
  },
  {
    name: "Amit Kumar",
    role: "Father of Ishaan",
    content:
      "Ishaan was well prepared, academically and emotionally, for primary school. The transition was seamless thanks to his teachers.",
  },
];

const initials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("");

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setCurrentIndex((prev) => (prev + 1) % testimonials.length), 6000);
    return () => clearInterval(id);
  }, [isAutoPlaying]);

  const current = testimonials[currentIndex];

  return (
    <section aria-labelledby="testimonials-title" className="bg-secondary py-20 md:py-28">
      <div className="container mx-auto grid items-center gap-10 px-4 lg:grid-cols-5 lg:gap-16">
        <div className="flex flex-col gap-8 lg:col-span-2">
          <SectionHeading
            id="testimonials-title"
            align="left"
            eyebrow="Testimonials"
            title="What parents"
            highlight="say about us"
          />
          <ul className="grid grid-cols-2 gap-3" aria-label="Choose a parent review">
            {testimonials.map((t, index) => {
              const active = index === currentIndex;
              return (
                <li key={t.name}>
                  <button
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setIsAutoPlaying(false);
                      setCurrentIndex(index);
                    }}
                    className={`flex w-full items-center gap-3 rounded-2xl p-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                      active ? "bg-primary text-primary-foreground" : "bg-card text-foreground hover:bg-card/70"
                    }`}
                  >
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                        active ? "bg-accent text-accent-foreground" : "bg-secondary text-primary"
                      }`}
                    >
                      {initials(t.name)}
                    </span>
                    <span className="min-w-0 truncate text-sm font-bold">{t.name.split(" ")[0]}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <figure
          key={currentIndex}
          className="animate-fade-in relative flex flex-col gap-8 rounded-[2rem] bg-card p-8 shadow-xl md:p-12 lg:col-span-3"
          aria-live={isAutoPlaying ? "off" : "polite"}
        >
          <Quote className="h-12 w-12 text-accent" aria-hidden="true" />
          <blockquote className="font-display text-xl leading-relaxed text-foreground text-pretty md:text-3xl md:leading-snug">
            {current.content}
          </blockquote>
          <figcaption className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
            <span className="flex items-center gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary font-bold text-primary-foreground">
                {initials(current.name)}
              </span>
              <span className="flex flex-col">
                <span className="font-bold text-foreground">{current.name}</span>
                <span className="text-sm text-muted-foreground">{current.role}</span>
              </span>
            </span>
            <span className="flex gap-1" aria-label="Rated 5 out of 5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-accent text-accent" aria-hidden="true" />
              ))}
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
