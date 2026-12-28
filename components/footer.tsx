"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail, ArrowUp } from "lucide-react";

const quickLinks = [
  { href: "#about", label: "About Us" },
  { href: "#programmes", label: "Programmes" },
  { href: "#why-us", label: "Why Us" },
  { href: "#gallery", label: "Gallery" },
  { href: "#faq", label: "FAQs" },
  { href: "#contact", label: "Contact" },
];

const programmeLinks = ["Playgroup", "Nursery", "LKG", "UKG", "Class 1st to 8th"];

export function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 600);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <footer className="bg-primary pb-24 text-primary-foreground lg:pb-0">
      <div className="container mx-auto flex flex-col gap-12 px-4 pt-16 md:pt-20">
        <div className="flex flex-col items-start justify-between gap-6 rounded-[2rem] bg-accent p-8 text-accent-foreground md:flex-row md:items-center md:p-10">
          <div className="flex flex-col gap-2">
            <p className="font-display text-2xl font-semibold text-balance md:text-3xl">Admissions open for 2026-27</p>
            <p className="font-semibold text-accent-foreground/80">Give your little bird the best start. Seats are limited.</p>
          </div>
          <a
            href="tel:+919827356188"
            className="flex shrink-0 items-center gap-2 rounded-full bg-primary px-6 py-3 font-bold text-primary-foreground transition-transform hover:scale-105"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call 9827356188
          </a>
        </div>

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-5">
            <Link href="#home" className="flex items-center gap-3">
              <Image
                src="/brainy-birds-logo.png"
                alt=""
                width={56}
                height={56}
                className="h-14 w-14 rounded-full border-2 border-accent/60"
              />
              <span className="flex flex-col">
                <span className="font-display text-xl font-semibold">Brainy Birds School</span>
                <span className="text-xs font-semibold text-accent">Nurturing Bright Minds</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-primary-foreground/70">
              From Play Group to 8th Class, we help your child learn and grow in a happy and safe environment.
            </p>
          </div>

          <nav aria-label="Quick links" className="flex flex-col gap-4">
            <h2 className="font-display text-lg font-semibold">Quick Links</h2>
            <ul className="flex flex-col gap-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-primary-foreground/70 transition-colors hover:text-accent">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col gap-4">
            <h2 className="font-display text-lg font-semibold">Our Programmes</h2>
            <ul className="flex flex-col gap-2.5">
              {programmeLinks.map((label) => (
                <li key={label}>
                  <Link href="#programmes" className="text-sm text-primary-foreground/70 transition-colors hover:text-accent">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="font-display text-lg font-semibold">Contact</h2>
            <ul className="flex flex-col gap-3 text-sm text-primary-foreground/70">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                Near Stadium, Jawahar Colony, Shivpuri (M.P)
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <a href="tel:+919827356188" className="transition-colors hover:text-accent">
                  +91 9827356188
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <a href="mailto:brainybirdsschool@gmail.com" className="break-all transition-colors hover:text-accent">
                  brainybirdsschool@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/15 py-6 text-center text-sm text-primary-foreground/60 md:text-left">
          &copy; {new Date().getFullYear()} Brainy Birds School, Shivpuri. Made for little learners.
        </div>
      </div>

      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Scroll to top"
        className={`fixed bottom-24 right-4 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-lg transition-all duration-300 hover:scale-110 lg:bottom-8 lg:right-8 ${
          showScrollTop ? "opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <ArrowUp className="h-5 w-5" />
      </button>
    </footer>
  );
}
