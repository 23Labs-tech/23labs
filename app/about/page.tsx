import type { Metadata } from "next";
import Link from "next/link";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { DetailPageHero } from "@/components/sections/DetailPageHero";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { WhatWeStandFor } from "@/components/sections/WhatWeStandFor";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BreadcrumbJsonLd } from "@/components/site/BreadcrumbJsonLd";
import { howWeWorkSteps } from "@/lib/data";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  absoluteTitle: "About 23Labs | Practical Business Automation & Software",
  path: "/about",
  description:
    "Meet the software and automation studio behind 23Labs. Learn how we approach business problems, build systems and support clients after launch.",
  keywords: ["23Labs", "automation and software studio", "business automation Melbourne", "custom software development"],
});

export default function AboutPage() {
  return (
    <>
      <DetailPageHero
        eyebrow="About"
        title="A practical technology partner for the way your business works"
        highlight="the way your business works"
        description="23Labs serves clients across Australia and New Zealand remotely from Melbourne. We design and build business automation, custom software and connected systems for those clients."
        primaryCta={{ label: "Let's talk", href: "/contact" }}
      />

      <section className="sec">
        <div className="wrap">
          <SectionHeading title="Our story" />
          <div className="text-block reveal">
            <p>
              We work with businesses that have outgrown spreadsheets, manual processes and disconnected
              software, replacing unnecessary complexity with systems designed around how they actually
              operate.
            </p>
            <p>
              23Labs started with a simple belief: most businesses do not need more software, they need
              the right systems working together. Too often teams are stuck doing repetitive manual work,
              copying information between tools, and chasing tasks that technology should be handling
              quietly in the background.
            </p>
            <p>
              We partner with growing businesses to find where the friction is and build practical
              solutions that actually get used, from automating day-to-day operations to designing custom
              software and connected systems that are built to last.
            </p>
            <p>
              We keep the software you already use where it is doing its job, explain what we are
              proposing without jargon, and scope the smallest change that actually solves the problem
              rather than the biggest one we could sell. See the kind of work this leads to on{" "}
              <Link href="/work">real client projects</Link>, or browse{" "}
              <Link href="/services">the services we offer</Link>.
            </p>
            <p>
              Whatever the project, the goal is always the same: smarter systems that save time, reduce
              errors, and give your team confidence to grow.
            </p>
            <p>
              For businesses in New Zealand, that work is delivered remotely from Melbourne.{" "}
              <Link href="/new-zealand">How we work with New Zealand businesses</Link>. For how we handle
              data and access, see our <Link href="/security">security and governance approach</Link>.
            </p>
          </div>
        </div>
      </section>

      <WhatWeStandFor />

      <ProcessSection
        eyebrow="How we work"
        heading="How 23Labs helps clients work smarter"
        intro="We find the manual work slowing the business down, then build practical systems that save time, connect tools, and improve how work gets done."
        steps={howWeWorkSteps}
      />

      <ClosingCta
        title="Ready to remove the busywork?"
        highlight="the busywork"
        body="Tell us where the friction is and we'll show you a practical path forward, no obligation."
      />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ]}
      />
    </>
  );
}
