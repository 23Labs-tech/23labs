import type { Metadata } from "next";
import Link from "next/link";
import { BookingSection } from "@/components/contact/BookingSection";
import { EnquirySection } from "@/components/contact/EnquirySection";
import { DetailPageHero } from "@/components/sections/DetailPageHero";
import { BreadcrumbJsonLd } from "@/components/site/BreadcrumbJsonLd";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  absoluteTitle: "Contact 23Labs | Talk to Us About Your Current Process",
  path: "/contact",
  description:
    "Tell us what your team is doing manually, or which systems do not talk to each other, and we'll help work out a practical next step.",
  keywords: ["contact 23Labs", "book automation discovery call", "software project enquiry"],
});

type ContactPageProps = {
  searchParams: Promise<{ service?: string }>;
};

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams;
  const defaultService = typeof params.service === "string" ? params.service : "";

  return (
    <>
      <link rel="preconnect" href="https://assets.calendly.com" />
      <link rel="preconnect" href="https://calendly.com" />
      <link rel="dns-prefetch" href="//assets.calendly.com" />
      <link rel="dns-prefetch" href="//calendly.com" />

      <DetailPageHero
        eyebrow="Contact"
        title="Tell us what's slowing your business down"
        highlight="slowing your business down"
        description="You don't need a technical brief. Explain the task, process or disconnected system your team is dealing with, and we'll work out whether the answer is automation, an integration, custom software or something simpler."
      />
      <p className="contact-hero-note">
        Send an enquiry below, or book a time directly if you&apos;d rather talk it through live. See how
        this worked for a similar business:{" "}
        <Link href="/case-studies/huntress-recruitment">Huntress Recruitment</Link>.
      </p>

      <EnquirySection defaultService={defaultService} />
      <BookingSection />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ]}
      />
    </>
  );
}
