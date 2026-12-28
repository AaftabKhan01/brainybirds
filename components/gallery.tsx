"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { SectionHeading } from "@/components/section-heading";

const categories = ["All", "Classroom", "Activities", "Events", "Campus", "Robotics"] as const;
type Category = (typeof categories)[number];

const photos: { src: string; title: string; alt: string; category: Exclude<Category, "All"> }[] = [
  { src: "/slider/fish-art.jpg", title: "Little artists", alt: "Children holding up coloured fish drawings", category: "Activities" },
  { src: "/slider/school-building.png", title: "Our campus", alt: "Brainy Birds School building", category: "Campus" },
  { src: "/slider/independence-flags-1.jpg", title: "Independence Day", alt: "Children waving Indian flags", category: "Events" },
  { src: "/slider/classrooms-collage.jpg", title: "Mural classrooms", alt: "Collage of colourful classrooms", category: "Classroom" },
  { src: "/slider/healthy-food-2.jpg", title: "Healthy habits", alt: "Boy during a healthy food activity", category: "Activities" },
  { src: "/slider/thumbs-up.jpg", title: "Best buddies", alt: "Three children giving thumbs up", category: "Campus" },
  { src: "/slider/tricolor-hands-1.jpg", title: "Tricolour hands", alt: "Children raising tricolour painted hands", category: "Events" },
  { src: "/slider/coloring-lion-2.jpg", title: "Focus time", alt: "Students colouring under a lion mural", category: "Classroom" },
  { src: "/slider/cool-duo.jpg", title: "Fun days", alt: "Two children posing in sunglasses", category: "Campus" },
  { src: "/slider/body-parts.jpg", title: "Hands-on learning", alt: "Children with a handmade body parts chart", category: "Activities" },
  { src: "/slider/independence-flags-2.jpg", title: "Young patriots", alt: "Girls with painted cheeks holding flags", category: "Events" },
  { src: "/slider/smart-screen.jpg", title: "Digital learning", alt: "Girl watching the smart screen", category: "Classroom" },
  { src: "/robotics-class-1.jpeg", title: "Robotics class", alt: "Students learning about robots and programming in the smart classroom", category: "Robotics" },
  { src: "/classroom-mural-1.jpeg", title: "Colourful mural", alt: "Beautiful rainbow and butterfly mural on classroom wall", category: "Classroom" },
  { src: "/classroom-mural-2.jpeg", title: "Rainbow wall", alt: "Children sitting under a rainbow painted wall", category: "Classroom" },
  { src: "/classroom-mural-3.jpeg", title: "Creative space", alt: "Classroom with vibrant rainbow and cloud decorations", category: "Classroom" },
  { src: "/classroom-window-1.jpeg", title: "Bright windows", alt: "Classroom with large windows letting in natural light", category: "Classroom" },
  { src: "/classroom-window-2.jpeg", title: "Cozy corner", alt: "Classroom window with colorful curtains", category: "Classroom" },
  { src: "/classroom-window-3.jpeg", title: "Sunny room", alt: "Bright classroom with fan and windows", category: "Classroom" },
];

export function Gallery() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const [selected, setSelected] = useState<number | null>(null);
  const [sectionRef, isInView] = useScrollAnimation<HTMLElement>(0.05);

  const filtered = activeCategory === "All" ? photos : photos.filter((p) => p.category === activeCategory);
  const current = selected !== null ? filtered[selected] : null;
  const step = (delta: number) =>
    setSelected((i) => (i === null ? i : (i + delta + filtered.length) % filtered.length));

  return (
    <section ref={sectionRef} id="gallery" aria-labelledby="gallery-title" className="bg-background py-20 md:py-28">
      <div className="container mx-auto flex flex-col gap-10 px-4">
        <SectionHeading
          id="gallery-title"
          eyebrow="Gallery"
          title="Glimpses of"
          highlight="joy & learning"
          description="Real moments from our classrooms, activities and celebrations."
        />

        <div
          role="group"
          aria-label="Filter photos"
          className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0"
        >
          {categories.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveCategory(category)}
                className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  active
                    ? "bg-primary text-primary-foreground"
                    : "border border-border bg-card text-foreground hover:bg-secondary"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <ul
          key={activeCategory}
          className={`reveal columns-2 gap-3 sm:gap-4 md:columns-3 lg:columns-4 ${isInView ? "in-view" : ""}`}
        >
          {filtered.map((photo, index) => (
            <li key={photo.src} className="mb-3 break-inside-avoid sm:mb-4">
              <button
                type="button"
                onClick={() => setSelected(index)}
                className="group relative block w-full overflow-hidden rounded-2xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring"
                aria-label={`View photo: ${photo.title}`}
              >
                <div className={`relative w-full ${index % 3 === 1 ? "aspect-square" : "aspect-[3/4]"}`}>
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-primary/85 to-transparent p-3 pt-10 text-left text-primary-foreground">
                  <span className="text-sm font-bold leading-tight">{photo.title}</span>
                  <Expand className="h-4 w-4 shrink-0 opacity-80" aria-hidden="true" />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <Dialog open={current !== null} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent
          className="max-w-[min(92vw,56rem)] gap-0 overflow-hidden rounded-3xl border-0 bg-card p-0 sm:max-w-[min(92vw,56rem)]"
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") step(-1);
            if (e.key === "ArrowRight") step(1);
          }}
        >
          {current && (
            <>
              <div className="relative h-[70svh] w-full bg-primary">
                <Image src={current.src} alt={current.alt} fill sizes="92vw" className="object-contain" />
              </div>
              <div className="flex items-center justify-between gap-4 p-4 md:p-5">
                <div className="flex min-w-0 flex-col">
                  <DialogTitle className="font-display text-xl font-semibold text-foreground">{current.title}</DialogTitle>
                  <DialogDescription className="text-sm text-muted-foreground">
                    {current.category} &middot; {(selected ?? 0) + 1} of {filtered.length}
                  </DialogDescription>
                </div>
                <div className="flex shrink-0 gap-2">
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    aria-label="Previous photo"
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-secondary text-primary hover:bg-secondary/70"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    aria-label="Next photo"
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-secondary text-primary hover:bg-secondary/70"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
