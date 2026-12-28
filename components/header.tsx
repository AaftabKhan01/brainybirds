"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, Phone, Mail, MapPin, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#programmes", label: "Programmes" },
  { href: "#why-us", label: "Why Us" },
  { href: "#gallery", label: "Gallery" },
  { href: "#notices", label: "Notices" },
  { href: "#faq", label: "FAQs" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  return (
    <header className="sticky top-0 z-50">
      <div
        className={`hidden overflow-hidden bg-primary text-primary-foreground transition-[max-height] duration-300 md:block ${
          isScrolled ? "max-h-0" : "max-h-14"
        }`}
      >
        <div className="container mx-auto flex items-center justify-between gap-4 px-4 py-2 text-sm">
          <div className="flex items-center gap-6">
            <a href="tel:+919827356188" className="flex items-center gap-2 font-semibold transition-colors hover:text-accent">
              <Phone className="h-4 w-4" aria-hidden="true" />
              +91 9827356188
            </a>
            <a
              href="mailto:brainybirdsschool@gmail.com"
              className="hidden items-center gap-2 transition-colors hover:text-accent lg:flex"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              brainybirdsschool@gmail.com
            </a>
            <span className="hidden items-center gap-2 text-primary-foreground/75 xl:flex">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              Near Stadium, Jawahar Colony, Shivpuri
            </span>
          </div>
          <span className="flex items-center gap-2 rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-foreground">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-50" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            Admissions Open 2026-27
          </span>
        </div>
      </div>

      <div
        className={`relative border-b transition-all duration-300 ${
          isScrolled || isMenuOpen
            ? "border-border bg-card/95 shadow-sm backdrop-blur-md"
            : "border-transparent bg-card"
        }`}
      >
        <nav aria-label="Main" className="container mx-auto flex items-center justify-between gap-4 px-4 py-3">
          <Link href="#home" className="group flex items-center gap-3" onClick={() => setIsMenuOpen(false)}>
            <Image
              src="/brainy-birds-logo.png"
              alt=""
              width={64}
              height={64}
              className="h-12 w-12 rounded-full border-2 border-accent/60 shadow-sm transition-transform duration-300 group-hover:scale-105 md:h-14 md:w-14"
              priority
            />
            <span className="flex flex-col">
              <span className="font-display text-lg font-semibold leading-tight text-foreground md:text-xl">
                Brainy Birds School
              </span>
              <span className="text-xs font-semibold text-muted-foreground">Nurturing Bright Minds</span>
              <span className="text-[10px] font-medium text-muted-foreground/75">On CBSE pattern · UDISE: 23064102085</span>
            </span>
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="rounded-full px-3 py-2 text-sm font-bold text-foreground transition-colors hover:bg-secondary hover:text-primary xl:px-4"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <Button
              asChild
              className="hidden rounded-full bg-accent px-5 font-bold text-accent-foreground shadow-sm hover:bg-accent/90 sm:inline-flex"
            >
              <a href="#contact">
                Enquire Now
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </Button>
            <button
              type="button"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-secondary text-primary transition-colors hover:bg-secondary/70 lg:hidden"
              onClick={() => setIsMenuOpen((open) => !open)}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {isMenuOpen && (
          <div
            id="mobile-menu"
            className="absolute inset-x-0 top-full h-[calc(100svh-4.5rem)] overflow-y-auto border-t border-border bg-card animate-fade-in lg:hidden"
          >
            <div className="container mx-auto flex flex-col gap-6 px-4 py-6">
              <ul className="flex flex-col gap-1">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => setIsMenuOpen(false)}
                      className="flex items-center justify-between rounded-2xl px-4 py-3 font-display text-2xl font-medium text-foreground transition-colors hover:bg-secondary"
                    >
                      {link.label}
                      <ArrowRight className="h-5 w-5 text-muted-foreground" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="flex flex-col gap-3 rounded-3xl bg-secondary p-4">
                <a
                  href="tel:+919827356188"
                  className="flex items-center justify-center gap-2 rounded-full bg-primary py-3 font-bold text-primary-foreground"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call 9827356188
                </a>
                <a
                  href="#contact"
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-full bg-accent py-3 font-bold text-accent-foreground"
                >
                  Enquire Now
                </a>
                <p className="text-center text-sm text-muted-foreground">Admissions Open 2026-27</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
