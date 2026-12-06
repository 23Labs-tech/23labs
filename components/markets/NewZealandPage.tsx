import Link from "next/link";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { DetailPageHero } from "@/components/sections/DetailPageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { JsonLd } from "@/components/site/JsonLd";
import { industryLinks } from "@/lib/industries";
import { newZealandPage } from "@/lib/newZealand";
import { absoluteUrl } from "@/lib/seo";
import { breadcrumbList, faqPageJsonLd, organizationId, websiteId } from "@/lib/schema";
import { serviceLandingPages } from "@/lib/services";

function FaqAnswer({ answer }: { answer: string }) {
  const marker = "case study";
  const index = answer.indexOf(marker);
  if (index === -1) return <p>{answer}</p>;

  return (
    <p>
      {answer.slice(0, index)}
      <Link href="/case-studies/huntress-recruitment">{marker}</Link>
      {answer.slice(index + marker.length)}
    </p>
  );
}

export function NewZealandPage() {
  const industries = newZealandPage.industries.slugs.flatMap((slug) => {
    const industry = industryLinks.find((item) => item.slug === slug);
    return industry ? [industry] : [];
  });

  return (
    <>
      <DetailPageHero
        eyebrow={newZealandPage.hero.eyebrow}
        title="Systems that make work easier for New Zealand businesses"
        highlight="New Zealand businesses"
        description={newZealandPage.hero.lead}
        primaryCta={{ label: "Book a workflow review", href: "/workflow-review" }}
        secondaryCta={{ label: newZealandPage.hero.secondaryLabel, href: "#services" }}
      />

      <section className="sec no-top">
        <div className="wrap">
          <SectionHeading title={newZealandPage.remote.heading} body={newZealandPage.remote.intro} />
          <div className="problem-grid reveal">
            {newZealandPage.remote.items.map((item) => (
              <div className="problem-card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec" id="services">
        <div className="wrap">
          <SectionHeading title={newZealandPage.services.heading} body={newZealandPage.services.intro} />
          <div className="industry-grid reveal">
            {serviceLandingPages.map((service) => (
              <Link href={service.href} className="industry-card industry-card-link" key={service.slug}>
                <h3>{service.navLabel}</h3>
                <p>{service.description}</p>
                <span className="industry-link">Learn more</span>
              </Link>
            ))}
          </div>
          <p className="home-view-all reveal">
            <Link href="/services" className="text-link">
              View all services
            </Link>
          </p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <SectionHeading title={newZealandPage.industries.heading} body={newZealandPage.industries.intro} />
          <div className="industry-grid reveal">
            {industries.map((industry) => (
              <Link href={industry.href} className="industry-card industry-card-link" key={industry.slug}>
                <h3>{industry.label}</h3>
                <p>{industry.description}</p>
                <span className="industry-link">Learn more</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <SectionHeading title={newZealandPage.proof.heading} />
          <div className="text-block reveal">
            {newZealandPage.proof.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="workflow-list reveal">
            <Link href={newZealandPage.proof.study.href} className="workflow-card proof-link">
              <h3>{newZealandPage.proof.study.label}</h3>
              <p>{newZealandPage.proof.study.body}</p>
              <span className="work-link">Read the case study</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="sec" id="faq">
        <div className="wrap">
          <SectionHeading title="Common questions" />
          <div className="faq-list">
            {newZealandPage.faqs.map((item) => (
              <article className="faq-item faq-static" key={item.question}>
                <h3>{item.question}</h3>
                <FaqAnswer answer={item.answer} />
              </article>
            ))}
          </div>
        </div>
      </section>

      <ClosingCta
        title={newZealandPage.cta.title}
        highlight={newZealandPage.cta.highlight}
        body={newZealandPage.cta.body}
      />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebPage",
              "@id": `${absoluteUrl(newZealandPage.path)}#webpage`,
              url: absoluteUrl(newZealandPage.path),
              name: newZealandPage.metadataTitle,
              description: newZealandPage.description,
              inLanguage: "en-AU",
              isPartOf: { "@id": websiteId() },
              author: { "@id": organizationId() },
              publisher: { "@id": organizationId() },
            },
            breadcrumbList([
              { name: "Home", path: "/" },
              { name: "New Zealand", path: newZealandPage.path },
            ]),
            faqPageJsonLd(newZealandPage.path, [...newZealandPage.faqs]),
          ],
        }}
      />
    </>
  );
}
