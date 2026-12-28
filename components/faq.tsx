import { MessageCircle, Phone } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/section-heading";

const faqs = [
  {
    question: "What is the admission process?",
    answer:
      "It's simple and transparent. Call us or visit the campus, and after a short interaction with parents and a friendly readiness check for the child, we complete the formalities and welcome your child to the Brainy Birds family.",
  },
  {
    question: "Which classes do you offer?",
    answer:
      "We teach from Play Group to 8th Class: Playgroup (1.5-2.5 yrs), Nursery (2.5-3.5 yrs), LKG (3.5-4.5 yrs), UKG (4.5-5.5 yrs), and Class 1st to 8th.",
  },
  {
    question: "What are the school timings?",
    answer:
      "The school office is open Monday to Saturday, 8:00 AM to 2:00 PM. Pre-primary classes run 3-4 hours a day depending on the programme. Please call us for exact class timings.",
  },
  {
    question: "How do you ensure child safety?",
    answer:
      "Child safety is our top priority. We keep a secure campus with strict visitor and pickup rules, child-proofed classrooms, clean drinking water, hygiene care and monthly medical checkups.",
  },
  {
    question: "What is your teaching approach?",
    answer:
      "We combine play-based learning with smart digital classrooms, robotics and science activities, art, music and drama, so children grow cognitively, socially and emotionally.",
  },
];

export function FAQ() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-card py-20 md:py-28">
      <div className="container mx-auto grid items-start gap-12 px-4 lg:grid-cols-5 lg:gap-16">
        <div className="flex flex-col gap-8 lg:sticky lg:top-28 lg:col-span-2">
          <SectionHeading
            id="faq-title"
            align="left"
            eyebrow="FAQs"
            title="Questions parents"
            highlight="often ask"
            description="Can't find what you're looking for? We're always happy to talk."
          />
          <div className="flex flex-col gap-4 rounded-3xl bg-secondary p-6">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="flex flex-col">
                <span className="font-bold text-foreground">Still have questions?</span>
                <span className="text-sm text-muted-foreground">Mon - Sat, 8:00 AM - 2:00 PM</span>
              </span>
            </div>
            <Button asChild className="h-11 rounded-full bg-primary font-bold text-primary-foreground hover:bg-primary/90">
              <a href="tel:+919827356188">
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call 9827356188
              </a>
            </Button>
          </div>
        </div>

        <Accordion type="single" collapsible defaultValue="item-0" className="flex flex-col gap-3 lg:col-span-3">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={faq.question}
              value={`item-${index}`}
              className="rounded-2xl border border-border bg-background px-5 last:border-b data-[state=open]:border-primary/25 data-[state=open]:shadow-md md:px-6"
            >
              <AccordionTrigger className="py-5 text-left font-display text-lg font-medium text-foreground hover:no-underline md:text-xl">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="pb-5 text-base leading-relaxed text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
