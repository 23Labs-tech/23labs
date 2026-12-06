import Link from "next/link";
import { HowWeHelpShowcase } from "@/components/services/HowWeHelpShowcase";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { DetailPageHero } from "@/components/sections/DetailPageHero";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { JsonLd } from "@/components/site/JsonLd";
import { breadcrumbList, faqPageJsonLd, serviceJsonLd } from "@/lib/schema";
import { caseStudyPath, resolveCaseStudy } from "@/lib/caseStudyMatch";
import {
  getServiceLandingPage,
  type ServiceLandingPageData,
  type ServiceTextPart,
} from "@/lib/services";

function RichText({ parts }: { parts: readonly ServiceTextPart[] }) {
  return parts.map((part, index) =>
    part.href ? (
      <Link href={part.href} key={`${part.href}-${index}`}>
        {part.text}
      </Link>
    ) : (
      <span key={index}>{part.text}</span>
    ),
  );
}

export function ServiceLandingPage({ service }: { service: ServiceLandingPageData }) {
  const contactHref = `/contact?service=${service.slug}#enquiry`;
  const relatedServices = service.relatedSlugs
    .map((slug) => getServiceLandingPage(slug))
    .filter((item): item is ServiceLandingPageData => Boolean(item));

  const proofStudies = service.proof.studies.flatMap((item) => {
    const study = resolveCaseStudy(item.match);
    if (!study) return [];
    return [{ ...item, href: caseStudyPath(study) }];
  });

  return (
    <>
      <DetailPageHero
        eyebrow="Services"
        title={service.hero.title}
        highlight={service.hero.highlight}
        description={service.hero.lead}
        primaryCta={{ label: "Book a workflow review", href: "/workflow-review" }}
        secondaryCta={{ label: "How we approach it", href: "#approach" }}
      />

      <section className="sec no-top">
        <div className="wrap">
          <SectionHeading title={service.audience.heading} body={service.audience.intro} />
          <div className="problem-grid reveal">
            {service.audience.items.map((item) => (
              <div className="problem-card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <SectionHeading title={service.problem.heading} body={service.problem.intro} />
          <div className="problem-grid reveal">
            {service.problem.items.map((item) => (
              <div className="problem-card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <SectionHeading title={service.howWeHelp.heading} body={service.howWeHelp.intro} />
          <HowWeHelpShowcase capabilities={service.howWeHelp.capabilities} />
        </div>
      </section>

      <section className="sec no-top">
        <div className="wrap">
          <SectionHeading title={service.boundary.heading} />
          <div className="text-block reveal">
            <p>
              <RichText parts={service.boundary.parts} />
            </p>
          </div>
        </div>
      </section>

      <ProcessSection
        id="approach"
        layout="split"
        eyebrow="How we work"
        heading={service.engagement.heading}
        intro={service.engagement.intro}
        cta={{ href: contactHref, label: "Let's talk" }}
        steps={service.engagement.steps}
      />

      <section className="sec">
        <div className="wrap">
          <SectionHeading title={service.useCases.heading} body={service.useCases.intro} />
          <div className="usecase-grid reveal">
            {service.useCases.items.map((item) => (
              <div className="usecase-card" key={item.label}>
                <span className="mono">{item.label}</span>
                <p>{item.body}</p>
                {item.links?.length ? (
                  <div className="usecase-links">
                    {item.links.map((link) => (
                      <Link href={link.href} className="work-link" key={link.href}>
                        {link.label}
                      </Link>
                    ))}
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <SectionHeading title={service.proof.heading} />
          <div className="text-block reveal">
            <p>
              <RichText parts={service.proof.intro} />
            </p>
          </div>
          {proofStudies.length ? (
            <div className="usecase-grid follow reveal">
              {proofStudies.map((item) => (
                <div className="usecase-card" key={item.href}>
                  <span className="mono">{item.relation === "contrast" ? "Related project" : "Case study"}</span>
                  <h3>{item.label}</h3>
                  <p>{item.summary}</p>
                  <Link href={item.href} className="work-link">
                    Discuss a similar project
                  </Link>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      </section>

      {relatedServices.length ? (
        <section className="sec no-top related-sec">
          <div className="wrap">
            <SectionHeading title="You might also need" />
            <div className="related-links reveal">
              {relatedServices.map((item) => (
                <Link href={item.href} className="related-link" key={item.slug}>
                  <div className="related-link-body">
                    <h3>{item.navLabel}</h3>
                    <p>{item.description}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <FaqAccordion items={service.faqs} idPrefix={`faq-${service.slug}`} />

      <ClosingCta title={service.cta.title} highlight={service.cta.highlight} body={service.cta.body} />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            serviceJsonLd({
              name: service.navLabel,
              description: service.description,
              path: service.href,
            }),
            faqPageJsonLd(service.href, service.faqs),
            breadcrumbList([
              { name: "Home", path: "/" },
              { name: "Services", path: "/services" },
              { name: service.navLabel, path: service.href },
            ]),
          ],
        }}
      />
    </>
  );
}
