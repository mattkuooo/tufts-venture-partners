import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { faqItems } from "@/data/faq";
import { recruitmentSteps } from "@/data/recruitment";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Get Involved",
  description:
    "How to join Tufts Venture Partners: how analyst recruitment works, and FAQ.",
};

/** Links in the hero sit on navy, so the blue link colour would vanish. */
const heroLink =
  "font-medium text-white underline decoration-white/40 underline-offset-4 transition-colors hover:decoration-white";

export default function ApplyPage() {
  return (
    <>
      <PageHero eyebrow="Recruitment" title="Get Involved">
        Follow us on{" "}
        <a
          href={site.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className={heroLink}
        >
          Instagram
        </a>{" "}
        and{" "}
        <a
          href={site.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className={heroLink}
        >
          LinkedIn
        </a>
        , or reach out with questions at{" "}
        <a href={`mailto:${site.email}`} className={heroLink}>
          {site.email}
        </a>
        .
      </PageHero>

      {/* Recruitment is closed, so the action is the E-list rather than a
          dead "Apply" button. */}
      <section id="join" className="py-20">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal
            className="flex flex-col gap-6 rounded-2xl bg-tufts-blue/[0.05] p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between"
          >
            <div>
              <h2 className="font-heading text-xl font-bold text-foreground">
                Our next recruitment will be in Fall 2027
              </h2>
              <p className="mt-2 max-w-xl leading-relaxed text-muted-foreground">
                Join the E-list to hear when applications open.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <Button
                size="lg"
                className="bg-tufts-blue text-white hover:bg-tufts-blue/90"
                nativeButton={false}
                render={
                  <a href={site.elist} target="_blank" rel="noopener noreferrer" />
                }
              >
                Join the E-list <ArrowRight className="size-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                nativeButton={false}
                render={<a href={`mailto:${site.email}`} />}
              >
                Email us
              </Button>
            </div>
          </Reveal>

          <Reveal>
            <h2 className="font-heading mt-14 text-xl font-bold text-foreground">
              How recruitment works
            </h2>
          </Reveal>
          <ol className="mt-6 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-5">
            {recruitmentSteps.map((step, i) => (
              <Reveal
                as="li"
                key={step.step}
                delay={i * 0.08}
                className="border-t-2 border-tufts-blue/20 pt-5"
              >
                <p className="font-heading text-sm font-black text-tufts-blue">
                  {step.step}
                </p>
                <h3 className="font-heading mt-2 font-bold leading-snug text-foreground">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section
        id="faq"
        className="border-t border-border/60 bg-surface py-20"
      >
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <SectionHeading title="FAQ" tone="brown" />
          </Reveal>
          <Reveal delay={0.1}>
            <Accordion className="mt-8 gap-8">
            {faqItems.map((item, i) => (
              <AccordionItem
                key={item.question}
                value={i}
                className="border-b-0"
              >
                <AccordionTrigger className="cursor-pointer py-0 text-base font-medium text-foreground hover:no-underline sm:text-lg">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="pt-3 text-base leading-relaxed text-muted-foreground">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          </Reveal>
        </div>
      </section>
    </>
  );
}
