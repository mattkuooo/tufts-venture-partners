import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { DetailSections } from "@/components/sections/detail-sections";
import { eventAreas } from "@/data/events";
import { site } from "@/data/site";
import { pastSpeakers } from "@/data/speakers";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Fireside chats, speaker series, and pitch competitions hosted by Tufts Venture Partners.",
};

export default function EventsPage() {
  return (
    <>
      {/* Campus stands in until there is a photo from an actual event worth
          leading with — swap the image here when one exists. */}
      <PageHero
        eyebrow="TVP Academy · Speaker Series · Pitch Competitions"
        title="Events"
      >
        How we train new members, who we bring to campus, and how we connect
        Tufts to the wider Boston venture capital community.
        <div className="mt-7">
          <Button
            size="lg"
            className="bg-white text-tufts-blue hover:bg-white/90"
            nativeButton={false}
            render={
              <a href={site.luma} target="_blank" rel="noopener noreferrer" />
            }
          >
            See upcoming events on Luma <ArrowRight className="size-4" />
          </Button>
        </div>
      </PageHero>

      <section className="py-20">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading title="What We Host" rule={false} />
        </div>
        <div className="mt-10">
          <DetailSections sections={eventAreas} rule={false} className="max-w-6xl" />
        </div>
      </section>

      {/* An archive, so it stays small: one row of portraits on desktop. */}
      <section className="border-t border-border/60 bg-surface py-14">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading title="Past Academy Speakers" tone="brown" />
          <Reveal delay={0.1}>
            <ul className="mt-8 grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-4 lg:grid-cols-7">
              {pastSpeakers.map((speaker) => (
                <li key={speaker.name} className="text-center">
                  <div className="relative mx-auto size-20 overflow-hidden rounded-full bg-secondary lg:size-24">
                    <Image
                      src={speaker.image}
                      alt=""
                      fill
                      sizes="96px"
                      className="object-cover"
                      style={{ objectPosition: "50% 20%" }}
                    />
                  </div>
                  <p className="font-heading mt-3 text-sm font-bold leading-snug text-foreground">
                    {speaker.name}
                  </p>
                  <p className="mt-1 text-xs leading-snug text-muted-foreground">
                    {speaker.role}
                  </p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>
    </>
  );
}
