"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

type Slide = {
  src: string;
  alt: string;
  tag: string;
  title: string;
};

const slides: Slide[] = [
  { src: "/slider/welcome-cheer.jpg", alt: "Students in school uniform cheering with raised hands", tag: "Welcome", title: "Happy faces, every single morning" },
  { src: "/slider/school-building.png", alt: "Brainy Birds School building with purple signboard", tag: "Our Campus", title: "Brainy Birds School, Shivpuri" },
  { src: "/slider/classrooms-collage.jpg", alt: "Collage of colourful mural classrooms and a smart board lesson", tag: "Smart Classrooms", title: "Bright rooms built for curious minds" },
  { src: "/slider/fish-art.jpg", alt: "Children holding up their coloured fish drawings in the space-themed room", tag: "Art & Craft", title: "Little artists, proud creations" },
  { src: "/slider/tricolor-hands-1.jpg", alt: "Children raising tricolour painted hands in front of an ocean mural", tag: "Independence Day", title: "Celebrating India with tiny hands" },
  { src: "/slider/coloring-lion-1.jpg", alt: "Children colouring at red and yellow desks beside a lion mural", tag: "Activity Time", title: "Learning through colours" },
  { src: "/slider/independence-stage.jpg", alt: "Student speaking into a microphone on Independence Day stage", tag: "Stage Confidence", title: "Finding their voice early" },
  { src: "/slider/body-parts.jpg", alt: "Two children holding a handmade body parts flower chart", tag: "Hands-on Learning", title: "Concepts made simple and fun" },
  { src: "/slider/thumbs-up.jpg", alt: "Three children in plaid uniforms giving thumbs up", tag: "Friendships", title: "Where little buddies grow together" },
  { src: "/slider/independence-flags-1.jpg", alt: "Children waving Indian flags at the school Independence Day event", tag: "Celebrations", title: "Every festival, together" },
  { src: "/slider/numbers.jpg", alt: "Three children smiling in front of a numbers chart", tag: "Early Numeracy", title: "Counting 1, 2, 3 with a smile" },
  { src: "/slider/handprints.jpg", alt: "Class holding a handprint poster titled Little Birds of Brainy Birds", tag: "Our Little Birds", title: "Every hand leaves a mark" },
  { src: "/slider/healthy-food-2.jpg", alt: "Boy smiling during a healthy versus unhealthy food activity", tag: "Healthy Habits", title: "Good habits start here" },
  { src: "/slider/coloring-lion-2.jpg", alt: "Young students focused on colouring sheets under a lion mural", tag: "Focus & Fun", title: "Quiet minds, busy crayons" },
  { src: "/slider/cool-duo.jpg", alt: "Two children in sunglasses posing near an elephant mural", tag: "Fun Days", title: "Joy is part of the timetable" },
  { src: "/slider/independence-flags-2.jpg", alt: "Girls with painted cheeks holding Indian flags", tag: "Proud Moments", title: "Young patriots in the making" },
  { src: "/slider/smart-screen.jpg", alt: "Girl watching the smart screen in class", tag: "Digital Learning", title: "Stories come alive on screen" },
  { src: "/slider/healthy-food-1.jpg", alt: "Boy holding a food card during a nutrition activity", tag: "Life Skills", title: "Learning to choose right" },
  { src: "/slider/tricolor-hands-2.jpg", alt: "Children cheering with tricolour painted palms", tag: "Together", title: "One school, one big family" },
];

const INTERVAL = 4500;

export function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [userPaused, setUserPaused] = useState(false);

  const go = useCallback(
    (next: number) => setIndex((next + slides.length) % slides.length),
    [],
  );

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (paused || userPaused || reduce) return;
    const id = setTimeout(() => go(index + 1), INTERVAL);
    return () => clearTimeout(id);
  }, [index, paused, userPaused, go]);

  const current = slides[index];

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Brainy Birds School highlights"
      className="relative w-full overflow-hidden bg-primary"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(index - 1);
        if (e.key === "ArrowRight") go(index + 1);
      }}
    >
      <div className="relative h-[70svh] min-h-[420px] max-h-[720px] w-full">
        {slides.map((slide, i) => {
          const active = i === index;
          const near =
            active ||
            i === (index + 1) % slides.length ||
            i === (index - 1 + slides.length) % slides.length;
          return (
            <div
              key={slide.src}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${slides.length}`}
              aria-hidden={!active}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                active ? "opacity-100 z-10" : "opacity-0 z-0"
              }`}
            >
              {near && (
                <>
                  <Image
                    src={slide.src}
                    alt=""
                    fill
                    sizes="100vw"
                    className="object-cover scale-125 blur-2xl opacity-60"
                    priority={i === 0}
                  />
                  <div className="absolute inset-0 flex items-center justify-center md:justify-end md:pr-[8%] md:pb-14">
                    <div
                      className={`relative h-full w-full md:h-[86%] md:w-auto md:aspect-[3/4] md:rounded-3xl md:border-4 md:border-white/90 md:shadow-2xl overflow-hidden ${
                        active ? "slide-kenburns" : ""
                      }`}
                    >
                      <Image
                        src={slide.src}
                        alt={slide.alt}
                        fill
                        sizes="(min-width: 768px) 45vw, 100vw"
                        className="object-cover"
                        priority={i === 0}
                      />
                    </div>
                  </div>
                </>
              )}
            </div>
          );
        })}

        <div className="absolute inset-0 z-20 bg-gradient-to-t from-[var(--primary)]/90 via-[var(--primary)]/30 to-transparent md:bg-gradient-to-r md:from-[var(--primary)]/90 md:via-[var(--primary)]/50 md:to-transparent pointer-events-none" />

        <div className="absolute inset-x-0 bottom-0 z-30 md:inset-y-0 md:flex md:items-center">
          <div className="container mx-auto px-4 pb-20 md:pb-0">
            <div key={index} className="flex max-w-md flex-col gap-3 md:gap-4 animate-slide-up" aria-live={userPaused ? "polite" : "off"}>
              <span className="w-fit rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">
                {current.tag}
              </span>
              <h2 className="text-3xl md:text-5xl font-bold leading-tight text-white text-balance font-display font-semibold">
                {current.title}
              </h2>
              <a
                href="#contact"
                className="pointer-events-auto mt-2 w-fit rounded-full bg-white px-6 py-3 text-sm font-semibold text-primary shadow-lg transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Book a School Visit
              </a>
            </div>
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-0 z-30">
          <div className="container mx-auto flex items-center justify-between gap-4 px-4 pb-5">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => go(index - 1)}
                aria-label="Previous slide"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition hover:bg-white/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => setUserPaused((p) => !p)}
                aria-label={userPaused ? "Play slideshow" : "Pause slideshow"}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition hover:bg-white/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {userPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
              </button>
              <button
                type="button"
                onClick={() => go(index + 1)}
                aria-label="Next slide"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition hover:bg-white/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="flex items-center gap-3">
              <div className="hidden sm:flex items-center gap-1.5" role="tablist" aria-label="Choose slide">
                {slides.map((s, i) => (
                  <button
                    key={s.src}
                    type="button"
                    role="tab"
                    aria-selected={i === index}
                    aria-label={`Go to slide ${i + 1}: ${s.tag}`}
                    onClick={() => go(i)}
                    className={`h-1.5 rounded-full transition-all duration-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                      i === index ? "w-8 bg-accent" : "w-1.5 bg-white/50 hover:bg-white"
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm font-semibold text-white/80 tabular-nums">
                {String(index + 1).padStart(2, "0")} / {slides.length}
              </span>
            </div>
          </div>

          <div className="h-1 w-full bg-white/10">
            <div
              key={`${index}-${paused || userPaused}`}
              className="h-full bg-accent slide-progress"
              style={{
                animationDuration: `${INTERVAL}ms`,
                animationPlayState: paused || userPaused ? "paused" : "running",
              }}
            />
          </div>
        </div>
      </div>

      <style jsx>{`
        .slide-kenburns {
          animation: kenburns 6s ease-out forwards;
        }
        .slide-progress {
          width: 0;
          animation-name: progress;
          animation-timing-function: linear;
          animation-fill-mode: forwards;
        }
        @keyframes kenburns {
          from { transform: scale(1.08); }
          to { transform: scale(1); }
        }
        @keyframes progress {
          from { width: 0; }
          to { width: 100%; }
        }
        @media (prefers-reduced-motion: reduce) {
          .slide-kenburns, .slide-progress { animation: none; }
        }
      `}</style>
    </section>
  );
}
