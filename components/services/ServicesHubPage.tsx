import Link from "next/link";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { DetailPageHero } from "@/components/sections/DetailPageHero";
import { ServiceCardsGrid } from "@/components/sections/ServiceCardsGrid";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { JsonLd } from "@/components/site/JsonLd";
import { absoluteUrl } from "@/lib/seo";
import { breadcrumbList, organizationId, websiteId } from "@/lib/schema";
import { serviceLandingPages, servicesHub } from "@/lib/services";

const serviceCards = serviceLandingPages.map((service) => ({
  slug: service.slug,
  href: service.href,
  title: service.navLabel,
  description: service.cardDescription,
}));

export function ServicesHubPage() {
  return (
    <>
      <DetailPageHero
        eyebrow={servicesHub.hero.eyebrow}
        title={servicesHub.hero.title}
        highlight={servicesHub.hero.highlight}
        description={servicesHub.hero.lead}
        primaryCta={{ label: "Let's talk", href: "/contact" }}
      />

      <section className="sec no-top">
        <div className="wrap">
          <SectionHeading title="Six services" />
          <ServiceCardsGrid items={serviceCards} />
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <SectionHeading title="Which service applies" />
          <div className="text-block reveal">
            <p>
              <Link href="/services/business-process-automation">Business process automation</Link> is for a step
              that already follows a rule, such as quoting, onboarding, reporting, job allocation or data entry.
            </p>
            <p>
              <Link href="/services/ai-workflow-automation">AI workflow automation</Link> is for a step where
              someone has to read, extract or classify information that does not arrive in a fixed format.
            </p>
            <p>
              <Link href="/services/ai-agents">AI agents</Link> carry out a defined task inside your systems, such
              as a routine support reply or an internal lookup, with limits and a person on the steps that matter.
            </p>
            <p>
              <Link href="/services/system-integrations">System integration</Link> connects records between the CRM,
              accounting, job and website systems you already use, including an API where no connector exists.
            </p>
            <p>
              <Link href="/services/custom-software-development">Custom software</Link> is for when the process
              needs a place to live: an internal platform, a portal or a dashboard the current tools cannot provide.
            </p>
            <p>
              <Link href="/services/ongoing-support">Ongoing support</Link> keeps software, automations and
              integrations that are already in use matched to the business as it changes.
            </p>
            <p>
              23Labs is based in Melbourne and delivers this work remotely for businesses in Australia and{" "}
              <Link href="/new-zealand">New Zealand</Link>.
            </p>
          </div>
        </div>
      </section>

      <ClosingCta
        title={servicesHub.cta.title}
        highlight={servicesHub.cta.highlight}
        body={servicesHub.cta.body}
      />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebPage",
              "@id": `${absoluteUrl(servicesHub.path)}#webpage`,
              url: absoluteUrl(servicesHub.path),
              name: servicesHub.metadataTitle,
              description: servicesHub.description,
              inLanguage: "en-AU",
              isPartOf: { "@id": websiteId() },
              author: { "@id": organizationId() },
              publisher: { "@id": organizationId() },
            },
            breadcrumbList([
              { name: "Home", path: "/" },
              { name: "Services", path: servicesHub.path },
            ]),
          ],
        }}
      />
    </>
  );
}
