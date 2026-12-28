import { Phone, CalendarCheck } from "lucide-react";

export function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card/95 p-3 backdrop-blur-md lg:hidden">
      <div className="mx-auto grid max-w-md grid-cols-2 gap-3">
        <a
          href="tel:+919827356188"
          className="flex h-12 items-center justify-center gap-2 rounded-full bg-secondary font-bold text-primary"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          Call Now
        </a>
        <a
          href="#contact"
          className="flex h-12 items-center justify-center gap-2 rounded-full bg-primary font-bold text-primary-foreground"
        >
          <CalendarCheck className="h-4 w-4" aria-hidden="true" />
          Book a Visit
        </a>
      </div>
    </div>
  );
}
