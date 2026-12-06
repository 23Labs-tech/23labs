import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { CaseStudy } from "@/lib/caseStudies";

type RelatedSuccessStoriesProps = {
  caseStudies: CaseStudy[];
};

export function RelatedSuccessStories({ caseStudies }: RelatedSuccessStoriesProps) {
  if (!caseStudies.length) return null;

  return (
    <section className="home-sec">
      <div className="wrap home-wrap">
        <SectionHeading
          title="More success stories"
          body="See how we've helped businesses simplify operations, connect systems and reduce manual work."
        />
        <div className="home-cell-grid cols-3 related-content-grid reveal">
          {caseStudies.map((item) => (
            <Link href={`/case-studies/${item.slug}`} className="home-cell home-work-cell" key={item.slug}>
              <div className="home-work-media">
                <Image
                  src={item.heroImage.src}
                  alt={item.heroImage.alt}
                  fill
                  sizes="(max-width: 760px) 100vw, 33vw"
                />
              </div>
              <div className="home-work-body">
                <h3>{item.name}</h3>
                <p className="home-work-meta">{item.industry ?? item.category}</p>
                <p>{item.summary}</p>
                <span className="text-link">Read case study</span>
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
  );
}
