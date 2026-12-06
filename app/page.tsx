import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { DetailPageHero } from "@/components/sections/DetailPageHero";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { JsonLd } from "@/components/site/JsonLd";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { IndustryIcon } from "@/components/industries/IndustryIcon";
import { getAllPosts } from "@/lib/blog";
import { getCaseStudy } from "@/lib/caseStudies";
import { homeBuildItems, homeCaseStudies, homeFaqs, homeProblems, howWeWorkSteps } from "@/lib/data";
import { industryLinks } from "@/lib/industries";
import { createMetadata } from "@/lib/seo";

/**
 * Priority industries for the homepage, in the order requested. Only two of
 * the four requested sectors have a live page ("Transport & Logistics" ->
 * freight-logistics, "Trades & Field Services" -> trades-field-services) -
 * "Manufacturing & Fabrication" and "Property Maintenance" don't exist as
 * pages anywhere in the site, so they are not linked here (see
 * docs/WEBSITE_GROWTH_AUDIT.md). Construction and Real Estate fill the
 * remaining two slots as the closest existing, genuinely live pages.
 */
const homePriorityIndustryBlurbs: Record<string, string> = {
  "freight-logistics": "Quoting, allocation, proof of delivery and invoicing that stay connected to your TMS.",
  "trades-field-services": "Enquiries, quotes, scheduling and job updates, without the back-and-forth.",
  construction: "Project, compliance and client communication systems that keep pace with the job.",
  "real-estate": "Enquiries, inspections and maintenance requests linked to the right property record.",
};
const homePriorityIndustries = Object.keys(homePriorityIndustryBlurbs).map((slug) => {
  const industry = industryLinks.find((item) => item.slug === slug)!;
  return { ...industry, body: homePriorityIndustryBlurbs[slug] };
});

const FALLBACK_BLOG_IMAGE = "/23labs-logo-dark.png";

function formatBlogDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-AU", { day: "numeric", month: "long", year: "numeric" });
}

export const metadata: Metadata = createMetadata({
  absoluteTitle: "Custom Software & Business Automation | 23Labs",
  description:
    "23Labs builds custom software, business automation and system integrations for Australian and NZ businesses still running on manual work and spreadsheets.",
  ogDescription:
    "Custom software, business automation and system integrations for businesses still running on manual work and spreadsheets.",
  keywords: [
    "business automation Melbourne",
    "custom software development Melbourne",
    "workflow automation",
    "systems integration",
    "API integration",
    "AI automation",
  ],
});

export default function Home() {
  const workItems = homeCaseStudies
    .map((item) => ({ ...item, full: getCaseStudy(item.slug) }))
    .filter((item) => item.full);
  const posts = getAllPosts().slice(0, 3);

  return (
    <>
      <DetailPageHero
        eyebrow="23Labs"
        title="We solve business problems with technology"
        highlight="business problems"
        description="We help businesses automate repetitive tasks, connect their existing systems and build custom software that makes everyday operations simpler and more efficient."
        primaryCta={{ label: "Book a workflow review", href: "/workflow-review" }}
        secondaryCta={{ label: "See our work", href: "/work" }}
      />

      {/* Neutral proof strip: no client logos/testimonials exist to show yet */}
      <div className="wrap home-wrap">
        <div className="home-proof-strip">
          <span>Business process automation</span>
          <span>System integrations</span>
          <span>Custom software</span>
          <span>AI workflows and agents</span>
        </div>
      </div>

      {/* The problems we solve */}
      <section className="home-sec">
        <div className="wrap home-wrap">
          <SectionHeading
            title="The problems we solve"
            body="Different businesses, the same underlying pattern: work that should move on its own is still moving through people."
          />
          <div className="problem-grid reveal">
            {homeProblems.map((item) => (
              <div className="problem-card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About 23Labs */}
      <section className="home-sec">
        <div className="wrap home-wrap">
          <div className="home-about reveal">
            <div className="home-about-media">
              <Image
                src="/home-hero-header.jpeg"
                alt="23Labs team reviewing an automated workflow"
                fill
                sizes="(max-width: 900px) 100vw, 50vw"
              />
            </div>
            <div className="home-about-copy">
              <p className="mono">About 23Labs</p>
              <h2>Practical technology, built around your business</h2>
              <p>
                23Labs started with a simple belief: most businesses do not need more software, they
                need the right systems working together. We work with businesses that have outgrown
                spreadsheets, manual processes and disconnected software, replacing unnecessary
                complexity with systems designed around how they actually operate.
              </p>
              <Link href="/about" className="text-link">
                Learn more about 23Labs
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* What we build */}
      <section className="home-sec" id="services">
        <div className="wrap home-wrap">
          <SectionHeading
            title="What we build"
            body="Four kinds of work, all covered by ongoing support after launch."
          />
          <div className="home-cell-grid cols-4 reveal">
            {homeBuildItems.map((item, index) => (
              <Link href={item.href} className="home-cell" key={item.slug}>
                <span className="home-cell-num">{String(index + 1).padStart(2, "0")}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Priority industries */}
      <section className="home-sec">
        <div className="wrap home-wrap">
          <SectionHeading title="Built for businesses that are growing" />
          <div className="home-cell-grid cols-4 reveal">
            {homePriorityIndustries.map((industry) => (
              <Link href={industry.href} className="home-cell" key={industry.slug}>
                <IndustryIcon icon={industry.icon} />
                <h3>{industry.label}</h3>
                <p>{industry.body}</p>
              </Link>
            ))}
          </div>
          <p className="home-view-all reveal">
            <Link href="/industries" className="text-link">
              View all industries
            </Link>
          </p>
        </div>
      </section>

      <ProcessSection
        eyebrow="How we work"
        heading="We start with the business, not the technology"
        intro="We look at how your business actually operates, identify where time is being lost, and work out what can be improved through automation, integrations or custom software."
        steps={howWeWorkSteps}
      />

      {/* Selected work */}
      <section className="home-sec" id="work">
        <div className="wrap home-wrap">
          <SectionHeading title="Systems running in real businesses" />
          <div className="home-cell-grid cols-3 reveal">
            {workItems.map((item) => (
              <Link href={`/case-studies/${item.slug}`} className="home-cell home-work-cell" key={item.slug}>
                <div className="home-work-media">
                  <Image
                    src={item.full!.heroImage.src}
                    alt={item.full!.heroImage.alt}
                    fill
                    sizes="(max-width: 760px) 100vw, 33vw"
                  />
                </div>
                <div className="home-work-body">
                  <h3>{item.headline}</h3>
                  <p className="home-work-meta">{item.full!.industry ?? item.full!.category}</p>
                </div>
              </Link>
            ))}
          </div>
          <p className="home-view-all reveal">
            <Link href="/work" className="text-link">
              View all case studies
            </Link>
          </p>
        </div>
      </section>

      {/* Why 23Labs */}
      <section className="home-sec">
        <div className="wrap home-wrap">
          <div className="home-why reveal">
            <div className="home-why-copy">
              <p className="mono">Why 23Labs</p>
              <h2>Technology built around how your business works.</h2>
              <p>
                Most businesses don&apos;t need more software. They need their existing systems, people
                and processes to work better together.
              </p>
              <p>
                At 23Labs, we build practical automation, integrations and custom software that remove
                repetitive work, connect disconnected tools and make everyday operations easier to
                manage.
              </p>
              <p>
                We take the time to understand how your business operates before recommending what to
                build. Whether it&apos;s a small integration or a complete custom system, the goal is
                always the same: less manual work, fewer complications and more time to focus on
                running your business.
              </p>
              <ButtonLink href="/contact">Let&apos;s talk</ButtonLink>
            </div>
            <div className="home-why-media">
              <Image
                src="/site-images/photos/team-dashboard-presentation.png"
                alt="A team reviewing automated workflow data together on a dashboard"
                fill
                sizes="(max-width: 900px) 100vw, 45vw"
              />
            </div>
          </div>
        </div>
      </section>

      <FaqAccordion items={homeFaqs} heading="Common questions" className="home-sec" />

      {/* Insights */}
      <section className="home-sec">
        <div className="wrap home-wrap">
          <SectionHeading
            title="Insights"
            body="Practical insights on business automation, software and making everyday operations run better."
          />
          <div className="home-cell-grid cols-3 reveal">
            {posts.map((post) => {
              const hasImage = post.featuredImage !== FALLBACK_BLOG_IMAGE;
              return (
                <Link
                  href={`/blog/${post.slug}`}
                  className={`home-cell home-blog-cell${hasImage ? "" : " no-image"}`}
                  key={post.slug}
                >
                  {hasImage ? (
                    <div className="home-work-media">
                      <Image
                        src={post.featuredImage}
                        alt={post.imageAlt}
                        fill
                        sizes="(max-width: 760px) 100vw, 33vw"
                      />
                    </div>
                  ) : null}
                  <div className="home-blog-body">
                    <time className="home-blog-date" dateTime={post.date}>
                      {formatBlogDate(post.date)}
                    </time>
                    <h3>{post.title}</h3>
                    <p>{post.description}</p>
                    <span className="text-link">Read article</span>
                  </div>
                </Link>
              );
            })}
          </div>
          <p className="home-view-all reveal">
            <Link href="/blog" className="text-link">
              View all articles
            </Link>
          </p>
        </div>
      </section>

      <ClosingCta
        title="Have something worth fixing?"
        highlight="worth fixing"
        body="Tell us where the team is losing time. We will tell you what we would build, and whether it is worth building."
      />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: homeFaqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        }}
      />
    </>
  );
}
