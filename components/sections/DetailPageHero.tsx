import Link from "next/link";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Highlighted } from "@/components/ui/Highlight";

type DetailPageHeroCta = {
  label: string;
  href: string;
};

type DetailPageHeroProps = {
  eyebrow: string;
  title: string;
  /** The exact substring of `title` to render in the one approved blue phrase. */
  highlight: string;
  description: string;
  /** Small "Section / Page" link row above the eyebrow (case studies only). */
  breadcrumb?: { label: string; href: string }[];
  /** Omit entirely for blog articles, Contact and Legal pages. */
  primaryCta?: DetailPageHeroCta;
  secondaryCta?: DetailPageHeroCta;
};

export function DetailPageHero({
  eyebrow,
  title,
  highlight,
  description,
  breadcrumb,
  primaryCta,
  secondaryCta,
}: DetailPageHeroProps) {
  return (
    <header className="detail-hero">
      <div className="wrap detail-hero-shell">
        <div className="detail-hero-content">
          {breadcrumb?.length ? (
            <nav className="detail-hero-breadcrumb" aria-label="Breadcrumb">
              {breadcrumb.map((item, index) => (
                <span key={item.href}>
                  {index > 0 ? <span className="detail-hero-breadcrumb-sep">/</span> : null}
                  <Link href={item.href}>{item.label}</Link>
                </span>
              ))}
            </nav>
          ) : null}
          <span className="mono">{eyebrow}</span>
          <h1>
            <Highlighted text={title} phrase={highlight} />
          </h1>
          <p className="lead">{description}</p>
          {primaryCta ? (
            <div className="hero-actions">
              <ButtonLink href={primaryCta.href}>{primaryCta.label}</ButtonLink>
              {secondaryCta ? (
                <ButtonLink href={secondaryCta.href} variant="secondary">
                  {secondaryCta.label}
                </ButtonLink>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </header>
  );
}
