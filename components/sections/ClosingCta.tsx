import { ButtonLink } from "@/components/ui/ButtonLink";
import { Highlighted } from "@/components/ui/Highlight";

type ClosingCtaProps = {
  title: string;
  /** The exact substring of `title` to render in the one approved blue phrase. */
  highlight: string;
  body: string;
  label?: string;
  href?: string;
};

/**
 * The one closing-CTA component used on every page except Contact and
 * Legal (merges the former FinalCta and CtaSection). Layout never
 * changes - only title/highlight/body are tailored per page.
 */
export function ClosingCta({ title, highlight, body, label = "Let's talk", href = "/contact" }: ClosingCtaProps) {
  return (
    <section className="sec closing-cta">
      <div className="wrap closing-cta-in reveal">
        <h2>
          <Highlighted text={title} phrase={highlight} />
        </h2>
        <p className="lead">{body}</p>
        <div className="hero-actions">
          <ButtonLink href={href}>{label}</ButtonLink>
        </div>
      </div>
    </section>
  );
}
