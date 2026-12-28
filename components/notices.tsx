"use client";

import { Calendar, Clock, FileText, type LucideIcon } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { SectionHeading } from "@/components/section-heading";

type Notice = {
  icon: LucideIcon;
  title: string;
  items: string[];
  className: string;
};

const notices: Notice[] = [
  {
    icon: Calendar,
    title: "Holiday Calendar",
    items: [
      "Winter Break: Dec 25 - Jan 5",
      "Republic Day: Jan 26",
      "Holi: Mar 14",
      "Summer Break: May 1 - June 15",
    ],
    className: "bg-leaf/10 border-leaf/20",
  },
  {
    icon: Clock,
    title: "PTM Update",
    items: [
      "Next PTM: January 15, 2026",
      "Timing: 9:00 AM - 12:00 PM",
      "Report card distribution",
      "Meet teachers one-on-one",
    ],
    className: "bg-accent/10 border-accent/20",
  },
  {
    icon: FileText,
    title: "Examination Dates",
    items: [
      "Mid-term Exam: Feb 10-20",
      "Annual Exam: March 25 - April 5",
      "Practical Exams: March 15-20",
      "Result Declaration: April 10",
    ],
    className: "bg-primary/10 border-primary/20",
  },
];

function NoticeCard({ notice }: { notice: Notice }) {
  const Icon = notice.icon;
  return (
    <div className={`flex flex-col gap-4 rounded-3xl border p-6 shadow-sm ${notice.className}`}>
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-card text-primary">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <h3 className="font-display text-xl font-semibold text-foreground">{notice.title}</h3>
      </div>
      <ul className="flex flex-col gap-2">
        {notice.items.map((item, index) => (
          <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
            <span className="leading-relaxed">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Notices() {
  const [sectionRef, isInView] = useScrollAnimation<HTMLElement>(0.1);

  return (
    <section ref={sectionRef} id="notices" aria-labelledby="notices-title" className="bg-background py-20 md:py-28">
      <div className={`reveal container mx-auto flex flex-col gap-10 px-4 ${isInView ? "in-view" : ""}`}>
        <SectionHeading
          id="notices-title"
          eyebrow="Important Updates"
          title="Stay Informed"
          highlight="about important dates"
          description="Keep track of holidays, parent-teacher meetings, and examination schedules."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {notices.map((notice) => (
            <NoticeCard key={notice.title} notice={notice} />
          ))}
        </div>
      </div>
    </section>
  );
}
