import Link from "next/link";
import { CheckIcon, IndustryIcon } from "@/components/industries/IndustryIcon";
import { IndustryProblemSection } from "@/components/industries/IndustryProblemSection";
import { IndustrySolutionsGrid } from "@/components/industries/IndustrySolutionsGrid";
import { IndustrySuccessStories } from "@/components/industries/IndustrySuccessStories";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { DetailPageHero } from "@/components/sections/DetailPageHero";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { JsonLd } from "@/components/site/JsonLd";
import {
  industryLinks,
  industryOverview,
  industrySomethingElseCta,
  type CopyBlock,
  type IndustryPageData,
} from "@/lib/industries";
import { howWeWorkSteps } from "@/lib/data";
import { industryCostFaq, industryCostQuestions } from "@/lib/industryPricing";
import { breadcrumbList, faqPageJsonLd, serviceJsonLd } from "@/lib/schema";
import { resolveSuccessStories } from "@/lib/successStories";

function isCopyParts(paragraph: CopyBlock): paragraph is Exclude<CopyBlock, string> {
  return typeof paragraph !== "string";
}

function RichParagraph({ paragraph }: { paragraph: CopyBlock }) {
  if (!isCopyParts(paragraph)) {
    return <p>{paragraph}</p>;
  }

  return (
    <p>
      {paragraph.map((part, index) =>
        part.href ? (
          <Link href={part.href} key={`${part.href}-${index}`}>
            {part.text}
          </Link>
        ) : (
          <span key={`${part.text}-${index}`}>{part.text}</span>
        ),
      )}
    </p>
  );
}

function TextBlock({ paragraphs }: { paragraphs: readonly CopyBlock[] }) {
  return (
    <div className="text-block reveal">
      {paragraphs.map((paragraph, index) => (
        <RichParagraph paragraph={paragraph} key={index} />
      ))}
    </div>
  );
}

function IndustryProofSection({ proof }: { proof: NonNullable<IndustryPageData["proof"]> }) {
  return (
    <section className="sec">
      <div className="wrap">
        <SectionHeading eyebrow={proof.eyebrow} title={proof.title} />
        <div className="text-block reveal">
          {proof.paragraphs.map((paragraph, index) => (
            <RichParagraph paragraph={paragraph} key={index} />
          ))}
        </div>
        {proof.links?.length ? (
          <div className="workflow-list reveal">
            {proof.links.map((link) => (
              <Link href={link.href} className="workflow-card proof-link" key={link.href}>
                <h3>{link.label}</h3>
                <p>{link.body}</p>
                <span className="work-link">Read the case study</span>
              </Link>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}

function IndustryWorkflowSection({ workflows }: { workflows: NonNullable<IndustryPageData["workflows"]> }) {
  return (
    <section className="sec">
      <div className="wrap">
        <SectionHeading eyebrow={workflows.eyebrow} title={workflows.title} />
        {workflows.paragraphs?.length ? (
          <div className="text-block reveal">
            {workflows.paragraphs.map((paragraph, index) => (
              <RichParagraph paragraph={paragraph} key={index} />
            ))}
          </div>
        ) : null}
        <div className="workflow-list reveal">
          {workflows.items.map((item) => (
            <div className="workflow-card" key={item.title}>
              <h3>{item.title}</h3>
              {item.paragraphs.map((paragraph, index) => (
                <RichParagraph paragraph={paragraph} key={index} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function visibleFaqs(industry: IndustryPageData) {
  const faqs = [...(industry.faq ?? [])];
  const hasCostAnswer = faqs.some((item) => item.answer.includes("typically start from A$2,500"));
  if (!hasCostAnswer) {
    faqs.push(
      industryCostFaq(
        industryCostQuestions[industry.slug] ?? "How much does a project like this cost?",
      ),
    );
  }
  return faqs;
}

function SomethingElseCta() {
  return (
    <section className="sec no-top">
      <div className="wrap">
        <div className="inline-cta reveal">
          <h2>{industrySomethingElseCta.title}</h2>
          <p>{industrySomethingElseCta.body}</p>
          <p>
            <strong>{industrySomethingElseCta.label}</strong>
          </p>
          <div className="hero-actions">
            <Link href="/contact" className="btn btn-primary">
              Let&apos;s talk
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Display-only priority order for the industries hub: the two priority
 * sectors that have a live page (freight-logistics = "Transport &
 * Logistics", trades-field-services = "Trades & Field Services") shown
 * first, everything else in its existing order after. Computed here rather
 * than reordering the shared industryLinks export itself, since that array
 * also drives the nav mega-menu and footer link order, which should stay
 * unchanged.
 */
const priorityIndustrySlugs = new Set(["freight-logistics", "trades-field-services"]);
const industryLinksForHub = [
  ...industryLinks.filter((industry) => priorityIndustrySlugs.has(industry.slug)),
  ...industryLinks.filter((industry) => !priorityIndustrySlugs.has(industry.slug)),
];

export function IndustriesOverviewPage() {
  return (
    <>
      <DetailPageHero
        eyebrow={industryOverview.hero.eyebrow}
        title={industryOverview.hero.title}
        highlight={industryOverview.hero.highlight}
        description={industryOverview.hero.lead}
        primaryCta={{ label: "Let's talk", href: "/contact" }}
      />

      <section className="sec no-top">
        <div className="wrap">
          <SectionHeading eyebrow="Who we work with" title="Industries we work with" />
          <div className="industry-grid reveal">
            {industryLinksForHub.map((industry) => (
              <Link href={industry.href} className="industry-card industry-card-link" key={industry.slug}>
                <IndustryIcon icon={industry.icon} />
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
          <SectionHeading
            eyebrow={industryOverview.fix.eyebrow}
            title={industryOverview.fix.title}
            body={industryOverview.fix.body}
          />
          <div className="svc-checklist reveal">
            {industryOverview.fix.items.map((item) => (
              <div className="svc-check" key={item}>
                <CheckIcon />
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <SectionHeading eyebrow={industryOverview.approach.eyebrow} title={industryOverview.approach.title} />
          <TextBlock paragraphs={industryOverview.approach.paragraphs} />
        </div>
      </section>

      <ProcessSection eyebrow="How it works" heading="The 23Labs process" steps={howWeWorkSteps} />

      <section className="sec">
        <div className="wrap">
          <SectionHeading eyebrow={industryOverview.why.eyebrow} title={industryOverview.why.title} />
          <TextBlock paragraphs={industryOverview.why.paragraphs} />
        </div>
      </section>

      <ClosingCta
        title={industryOverview.cta.title}
        highlight="better systems"
        body={industryOverview.cta.body}
      />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          ...breadcrumbList([
            { name: "Home", path: "/" },
            { name: "Industries", path: "/industries" },
          ]),
        }}
      />
    </>
  );
}

export function IndustryDetailPage({ industry }: { industry: IndustryPageData }) {
  const industryLabel = industry.hero.eyebrow.split(" / ")[1] || industry.hero.eyebrow;
  const faqs = visibleFaqs(industry);
  const industryLink = industryLinks.find((item) => item.slug === industry.slug);
  const problemEyebrow = `Built for ${(industryLink?.label ?? industryLabel).toLowerCase()}`;
  const successStories = resolveSuccessStories(industry.slug);

  return (
    <>
      <DetailPageHero
        eyebrow="Industries"
        title={industry.hero.title}
        highlight={industry.hero.highlight}
        description={industry.hero.lead}
        primaryCta={{ label: "Book a workflow review", href: "/workflow-review" }}
        secondaryCta={{ label: "See what we can automate", href: "#solutions" }}
      />

      <IndustryProblemSection
        eyebrow={problemEyebrow}
        heading={industry.problemSection.heading}
        paragraphs={industry.problemSection.paragraphs}
        bullets={industry.problemSection.bullets}
        image={industry.supportingImage}
      />

      <IndustrySolutionsGrid
        id="solutions"
        heading={industry.solutions.heading}
        intro={industry.solutions.intro}
        items={industry.solutions.items}
      />

      {industry.workflows ? <IndustryWorkflowSection workflows={industry.workflows} /> : null}

      {industry.proof ? <IndustryProofSection proof={industry.proof} /> : null}

      <IndustrySuccessStories stories={successStories} />

      <SomethingElseCta />

      <ProcessSection eyebrow="How we work" heading="The 23Labs process" steps={howWeWorkSteps} />

      <FaqAccordion items={faqs} idPrefix={`faq-${industry.slug}`} heading="Common questions" />

      <ClosingCta title={industry.cta.title} highlight={industry.cta.highlight} body={industry.cta.body} />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            serviceJsonLd({
              name: industry.serviceName,
              description: industry.description,
              path: industry.href,
            }),
            breadcrumbList([
              { name: "Home", path: "/" },
              { name: "Industries", path: "/industries" },
              { name: industryLabel, path: industry.href },
            ]),
            faqPageJsonLd(industry.href, faqs),
          ],
        }}
      />
    </>
  );
}
