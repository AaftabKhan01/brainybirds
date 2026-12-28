import { MapPin, Phone, Mail, Clock, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/section-heading";

// Approximate pin at Shivpuri Stadium; replace with the school's exact coordinates when available.
const SCHOOL_COORDINATES = "25.413889,77.671667";
const MAP_EMBED_URL = `https://www.google.com/maps?q=${SCHOOL_COORDINATES}&z=16&output=embed`;
const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${SCHOOL_COORDINATES}`;

const contactInfo = [
  { icon: MapPin, title: "Visit Us", content: "Near Stadium, Jawahar Colony, Shivpuri (M.P)", tone: "bg-accent/25 text-primary" },
  { icon: Phone, title: "Call Us", content: "+91 9827356188", href: "tel:+919827356188", tone: "bg-leaf/15 text-leaf" },
  {
    icon: Mail,
    title: "Email Us",
    content: "brainybirdsschool@gmail.com",
    href: "mailto:brainybirdsschool@gmail.com",
    tone: "bg-secondary text-primary",
  },
  { icon: Clock, title: "Working Hours", content: "Mon - Sat: 8:00 AM - 2:00 PM", tone: "bg-accent/25 text-primary" },
];

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-background py-20 md:py-28">
      <div className="container mx-auto flex flex-col gap-12 px-4">
        <SectionHeading
          id="contact-title"
          eyebrow="Contact Us"
          title="Come say hello,"
          highlight="we'd love to meet you"
          description="Have questions or want to book a school visit? Call, email, or find us on the map."
        />

        <div className="grid gap-6 lg:grid-cols-5">
          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-2 lg:grid-cols-1">
            {contactInfo.map((info) => (
              <li key={info.title} className="flex items-start gap-4 rounded-3xl border border-border bg-card p-5">
                <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${info.tone}`}>
                  <info.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="flex min-w-0 flex-col gap-1">
                  <h3 className="font-bold text-foreground">{info.title}</h3>
                  {info.href ? (
                    <a href={info.href} className="break-words text-muted-foreground transition-colors hover:text-primary">
                      {info.content}
                    </a>
                  ) : (
                    <p className="text-muted-foreground">{info.content}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>

          <div className="flex flex-col overflow-hidden rounded-3xl border border-border bg-card lg:col-span-3">
            <div className="relative min-h-80 flex-1 md:min-h-96">
              <iframe
                src={MAP_EMBED_URL}
                title="Brainy Birds School location: Near Stadium, Jawahar Colony, Shivpuri"
                className="absolute inset-0 h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <div className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center">
              <p className="flex items-center gap-3 font-semibold text-foreground">
                <MapPin className="h-5 w-5 shrink-0 text-leaf" aria-hidden="true" />
                Near Stadium, Jawahar Colony, Shivpuri
              </p>
              <Button asChild className="h-11 rounded-full bg-primary px-6 font-bold text-primary-foreground hover:bg-primary/90">
                <a href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer">
                  <Navigation className="h-4 w-4" aria-hidden="true" />
                  Get Directions
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
