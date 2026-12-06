import { CaseStudyCard } from "@/components/work/CaseStudyCard";
import { DetailPageHero } from "@/components/sections/DetailPageHero";
import { getAllCaseStudies } from "@/lib/caseStudies";

export function CaseStudyGrid() {
  const items = getAllCaseStudies();
  const [featuredItem, ...restItems] = items;

  return (
    <>
      <DetailPageHero
        eyebrow="Success stories"
        title="Practical systems running in real businesses"
        highlight="real businesses"
        description="See how we help businesses simplify operations, connect systems, automate workflows and build software around the way they actually work."
        primaryCta={{ label: "Let's talk", href: "/contact" }}
      />

      <section className="sec no-top">
        <div className="wrap">
          <p className="cs-count">
            {items.length} case {items.length === 1 ? "study" : "studies"} · Newest first
          </p>
          <div className="cs-grid">
            {featuredItem ? <CaseStudyCard item={featuredItem} featured /> : null}
            {restItems.map((item) => (
              <CaseStudyCard item={item} key={item.slug} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
