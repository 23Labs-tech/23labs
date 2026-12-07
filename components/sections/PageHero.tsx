import { HighlightedTitle } from "@/components/ui/HighlightedTitle";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  highlight?: string;
  body: string;
  className?: string;
};

export function PageHero({ eyebrow, title, highlight, body, className }: PageHeroProps) {
  const heroClassName = className ? `page-hero ${className}` : "page-hero";

  return (
    <header className={heroClassName}>
      <div className="hero-wide reveal in">
        <div className="hero-badge">{eyebrow}</div>
        <h1>
          <HighlightedTitle title={title} highlight={highlight} />
        </h1>
        <p className="lead">{body}</p>
      </div>
    </header>
  );
}
