"use client";

import { GraduationCap, Shield, Lightbulb, Users, Bot, Stethoscope } from "lucide-react";
import { useScrollAnimation, useCountUp } from "@/hooks/use-scroll-animation";
import { SectionHeading } from "@/components/section-heading";

const iconTones = ["bg-accent/25 text-primary", "bg-leaf/15 text-leaf", "bg-secondary text-primary"];

const features = [
  {
    icon: Shield,
    title: "Safe & Caring Environment",
    description: "Child-friendly, colourful classrooms that give parents complete peace of mind.",
  },
  {
    icon: Stethoscope,
    title: "Monthly Medical Checkups",
    description: "Regular health checkups for every student so they stay healthy and fit.",
  },
  {
    icon: Users,
    title: "Friendly Expert Teachers",
    description: "Trained teachers who nurture each child's unique potential with personal attention.",
  },
  {
    icon: Bot,
    title: "Robotics & Science",
    description: "Hands-on activities that spark curiosity, creativity and confidence.",
  },
  {
    icon: GraduationCap,
    title: "Smart Digital Classrooms",
    description: "Modern digital learning with a library, storybooks and rich resources.",
  },
  {
    icon: Lightbulb,
    title: "Fun & Creative Learning",
    description: "Art, robotics, science experiments and sports for well-rounded growth.",
  },
];

export function WhyChooseUs() {
  const [sectionRef, isInView] = useScrollAnimation<HTMLElement>(0.05);
  const [yearsRef, yearsCount] = useCountUp(2, 1500);
  const [studentsRef, studentsCount] = useCountUp(200, 2000);
  const [teachersRef, teachersCount] = useCountUp(10, 1500);

  const stats = [
    { ref: yearsRef, value: yearsCount, label: "Years Experience" },
    { ref: studentsRef, value: studentsCount, label: "Happy Students" },
    { ref: teachersRef, value: teachersCount, label: "Expert Teachers" },
  ];

  return (
    <section ref={sectionRef} id="why-us" aria-labelledby="why-title" className="bg-card py-20 md:py-28">
      <div className="container mx-auto flex flex-col gap-14 px-4">
        <SectionHeading
          id="why-title"
          eyebrow="Why Choose Us"
          title="Why parents trust"
          highlight="Brainy Birds"
          description="Your trusted partner for joyful, well-rounded early and primary education."
        />

        <ul className={`reveal grid gap-5 sm:grid-cols-2 lg:grid-cols-3 ${isInView ? "in-view" : ""}`}>
          {features.map((feature, index) => (
            <li
              key={feature.title}
              className="flex flex-col gap-4 rounded-3xl border border-border bg-background p-6 transition-colors duration-300 hover:border-primary/25 md:p-8"
            >
              <span
                className={`flex h-12 w-12 items-center justify-center rounded-2xl ${iconTones[index % iconTones.length]}`}
              >
                <feature.icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="font-display text-xl font-semibold text-foreground">{feature.title}</h3>
              <p className="leading-relaxed text-muted-foreground">{feature.description}</p>
            </li>
          ))}
        </ul>

        <div className="rounded-[2rem] bg-primary px-4 py-10 text-primary-foreground sm:px-8 md:py-14">
          <dl className="flex flex-row items-start justify-around divide-x divide-primary-foreground/15 text-center">
            {stats.map((stat) => (
              <div key={stat.label} ref={stat.ref} className="flex flex-1 flex-col-reverse gap-2 px-2">
                <dt className="text-xs font-semibold text-primary-foreground/75 sm:text-base">{stat.label}</dt>
                <dd className="font-display text-3xl font-semibold tabular-nums text-accent sm:text-5xl md:text-6xl">
                  {stat.value.toLocaleString()}+
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
