import Link from "next/link";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { DetailPageHero } from "@/components/sections/DetailPageHero";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { JsonLd } from "@/components/site/JsonLd";
import { SafeByDesign } from "@/components/solutions/SafeByDesign";
import { getPostBySlug } from "@/lib/blog";
import { caseStudyPath, resolveCaseStudy } from "@/lib/caseStudyMatch";
import { industryLinks } from "@/lib/industries";
import { breadcrumbList, faqPageJsonLd, serviceJsonLd } from "@/lib/schema";
import { getServiceLandingPage, type ServiceLandingPageData } from "@/lib/services";
import { solutionPath, type SolutionPage } from "@/lib/solutions";

export function SolutionLandingPage({ solution }: { solution: SolutionPage }) {
  const path = solutionPath(solution.slug);

  const proofStudies = (solution.proof?.studies ?? []).flatMap((item) => {
    const study = resolveCaseStudy(item.match);
    return study ? [{ ...item, href: caseStudyPath(study) }] : [];
  });

  const guides = solution.guideSlugs.flatMap((slug) => {
    const post = getPostBySlug(slug);
    return post ? [post] : [];
  });

  const services = solution.serviceSlugs
    .map((slug) => getServiceLandingPage(slug))
    .filter((item): item is ServiceLandingPageData => Boolean(item));

  const industries = (solution.industryHrefs ?? []).flatMap((href) => {
    const industry = industryLinks.find((item) => item.href === href);
    return industry ? [industry] : [];
  });

  return (
    <>
      <DetailPageHero
        eyebrow={solution.hero.eyebrow}
        title={solution.hero.title}
        highlight={solution.hero.highlight}
        description={solution.hero.lead}
        primaryCta={{ label: "Let's talk", href: "/contact#enquiry" }}
      />

      <section className="sec no-top">
        <div className="wrap">
          <SectionHeading title={solution.problem.heading} body={solution.problem.intro} />
          <div className="problem-grid reveal">
            {solution.problem.items.map((item) => (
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
          <SectionHeading title={solution.impact.heading} body={solution.impact.intro} />
          <div className="problem-grid reveal">
            {solution.impact.items.map((item) => (
              <div className="problem-card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProcessSection
        eyebrow="How we fix it"
        heading={solution.approach.heading}
        intro={solution.approach.intro}
        cta={{ href: "/contact#enquiry", label: "Let's talk" }}
        steps={solution.approach.steps}
      />

      <section className="sec no-top">
        <div className="wrap">
          <div className="text-block reveal">
            <p>
              <strong>The result:</strong> {solution.result}
            </p>
          </div>
        </div>
      </section>

      {proofStudies.length && solution.proof ? (
        <section className="sec">
          <div className="wrap">
            <SectionHeading title={solution.proof.heading} body={solution.proof.intro} />
            <div className="usecase-grid reveal">
              {proofStudies.map((item) => (
                <div className="usecase-card" key={item.href}>
                  <span className="mono">Case study</span>
                  <h3>{item.label}</h3>
                  <p>{item.summary}</p>
                  <Link href={item.href} className="work-link">
                    Discuss a similar project
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {solution.category === "operations" ? <SafeByDesign /> : null}

      {guides.length ? (
        <section className="sec">
          <div className="wrap">
            <SectionHeading title="Read more on this" />
            <div className="usecase-grid reveal">
              {guides.map((post) => (
                <div className="usecase-card" key={post.slug}>
                  <span className="mono">Guide</span>
                  <h3>{post.title}</h3>
                  <p>{post.description}</p>
                  <Link href={`/blog/${post.slug}`} className="work-link">
                    Read article
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {services.length ? (
        <section className="sec no-top related-sec">
          <div className="wrap">
            <SectionHeading title="Services behind this" />
            <div className="related-links reveal">
              {services.map((item) => (
                <Link href={item.href} className="related-link" key={item.slug}>
                  <div className="related-link-body">
                    <h3>{item.navLabel}</h3>
                    <p>{item.description}</p>
                  </div>
                </Link>
              ))}
            </div>
            {industries.length ? (
              <div className="text-block reveal">
                <p>
                  Common in{" "}
                  {industries.map((industry, index) => (
                    <span key={industry.href}>
                      {index > 0 ? (index === industries.length - 1 ? " and " : ", ") : null}
                      <Link href={industry.href}>{industry.label.toLowerCase()}</Link>
                    </span>
                  ))}
                  .
                </p>
              </div>
            ) : null}
          </div>
        </section>
      ) : null}

      <FaqAccordion items={solution.faqs} idPrefix={`faq-${solution.slug}`} />

      <ClosingCta
        title={solution.cta.title}
        highlight={solution.cta.highlight}
        body={solution.cta.body}
        href="/contact#enquiry"
      />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            serviceJsonLd({ name: solution.navLabel, description: solution.description, path }),
            faqPageJsonLd(path, solution.faqs),
            breadcrumbList([
              { name: "Home", path: "/" },
              { name: "Solutions", path: "/solutions" },
              { name: solution.navLabel, path },
            ]),
          ],
        }}
      />
    </>
  );
}
