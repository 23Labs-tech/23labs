import { CaseStudyCard } from "@/components/work/CaseStudyCard";
import { getAllCaseStudies } from "@/lib/caseStudies";

/*
 * Work page hero. Uses the shared .page-hero treatment (centred, --paper-2)
 * so it opens the same way as the other top-level pages.
 */
export function CaseStudyHero() {
  const count = getAllCaseStudies().length;

  return (
    <header className="page-hero work-hero">
      <div className="hero-wide reveal in">
        <div className="hero-badge">Case studies</div>
        <h1>
          Real business problems. <span className="em">Practical systems that work.</span>
        </h1>
        <p className="hero-sub">Real work. Real results.</p>
        <p className="lead">
          See how we help businesses simplify operations, connect systems, automate workflows and build
          software around the way they actually work.
        </p>
        <div className="cs-count">
          {count} case {count === 1 ? "study" : "studies"} · Newest first
        </div>
      </div>
    </header>
  );
}

export function CaseStudyGrid() {
  const items = getAllCaseStudies();
  const [featuredItem, ...restItems] = items;

  return (
    <>
      <div className="wrap">
        <div className="cs-grid">
          {featuredItem ? <CaseStudyCard item={featuredItem} featured /> : null}
          {restItems.map((item) => (
            <CaseStudyCard item={item} key={item.slug} />
          ))}
        </div>
      </div>
    </>
  );
}
