import type { Metadata } from "next";
import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { PartnerForm } from "@/components/sections/partner-form";
import {
  partnershipExchange,
  partnershipTimeline,
  reviewSteps,
} from "@/data/partnership";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Partner With Us",
  description:
    "Venture firms, founders, and operators: get in touch with Tufts Venture Partners.",
};

export default function PartnerPage() {
  return (
    <>
      <PageHero eyebrow="VCs · Founders · Operators" title="Partner With Us">
        VCs, founders, and operators work with us as guest speakers, mentors,
        and sources of deal flow for our diligence teams. If you&apos;d like
        to work with {site.name}, get in touch below.
        <div className="mt-7">
          <Button
            size="lg"
            className="bg-white text-tufts-blue hover:bg-white/90"
            nativeButton={false}
            render={<a href="#contact" />}
          >
            Get in touch <ArrowDown className="size-4" />
          </Button>
        </div>
      </PageHero>

      <section className="border-b border-border/60 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <SectionHeading title="How a partnership works" rule={false} />
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">
              Partnerships with venture funds are{" "}
              <span className="font-semibold text-foreground">pro bono</span>{" "}
              and typically run 10 weeks.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <dl className="mt-10 grid gap-8 md:grid-cols-3 md:gap-12">
              {partnershipExchange.map((item) => (
                <div key={item.title}>
                  <dt className="font-heading text-lg font-bold text-tufts-blue">
                    {item.title}
                  </dt>
                  <dd className="mt-2 leading-relaxed text-foreground">
                    {item.description}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          {/* The middle column is wider because it covers eight of the ten
              weeks. */}
          <Reveal delay={0.15}>
            <ol className="mt-14 grid gap-8 md:grid-cols-[1fr_2fr_1fr] md:gap-0">
              {partnershipTimeline.map((phase) => (
                <li
                  key={phase.title}
                  className="relative border-l-2 border-tufts-blue/25 pl-6 md:border-l-0 md:border-t-2 md:pl-0 md:pr-8 md:pt-6"
                >
                  <span
                    aria-hidden
                    className="absolute -left-[7px] top-1 size-3 rounded-full bg-tufts-blue md:-top-[7px] md:left-0"
                  />
                  <p className="text-sm font-semibold text-tufts-blue">
                    {phase.when}
                  </p>
                  <h3 className="font-heading mt-1 font-bold text-foreground">
                    {phase.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {phase.description}
                  </p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-border/60 py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <Reveal>
            <SectionHeading title="How we review companies" rule={false} />
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              Every company goes through a full investment review before it
              reaches you.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <ol className="divide-y divide-border border-y border-border">
              {reviewSteps.map((step, i) => (
                <li
                  key={step.title}
                  className="grid grid-cols-[2rem_1fr] gap-x-4 py-4 sm:grid-cols-[2rem_11rem_1fr]"
                >
                  <span className="font-heading font-bold tabular-nums text-tufts-blue">
                    {i + 1}
                  </span>
                  <h3 className="font-heading font-bold text-foreground">
                    {step.title}
                  </h3>
                  <p className="col-start-2 leading-relaxed text-muted-foreground sm:col-start-3">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* The ask. */}
      <section
        id="contact"
        className="mx-auto max-w-6xl scroll-mt-8 px-6 py-20"
      >
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
          <Reveal as="div">
            <SectionHeading title="Who we work with" />

            <div className="mt-8 space-y-4 text-sm leading-relaxed text-muted-foreground">
              <p>
                <span className="font-semibold text-foreground">
                  For VCs &amp; investors:
                </span>{" "}
                additional deal flow, technical validation, due diligence, and
                market research.
              </p>
              <p>
                <span className="font-semibold text-foreground">
                  For founders:
                </span>{" "}
                a connection to investors that opens the door for funding.
              </p>
              <p>
                <span className="font-semibold text-foreground">
                  For alumni &amp; operators:
                </span>{" "}
                mentorship, workshop speaker events, and advisory seats.
              </p>
            </div>

            <p className="mt-8 text-sm text-muted-foreground">
              Prefer email? Reach us directly at{" "}
              <a
                href={`mailto:${site.email}`}
                className="font-medium text-tufts-blue hover:underline"
              >
                {site.email}
              </a>
              .
            </p>
          </Reveal>

          {/* White card rather than bare border, so the form reads as a panel
              lifted off the warm page ground. Fade rather than blur: inputs
              are interactive and a blur mid-focus would read as a glitch. */}
          <Reveal
            delay={0.15}
            variant="fade"
            className="rounded-2xl border border-border/60 bg-card p-6 sm:p-8"
          >
            <PartnerForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
