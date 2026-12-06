type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  body?: string;
};

/**
 * Every section heading site-wide, except the hero H1 and the closing
 * CTA's H2, goes through this component - centred, no blue highlight
 * (see DESIGN_SYSTEM.md's highlight rule).
 */
export function SectionHeading({ eyebrow, title, body }: SectionHeadingProps) {
  return (
    <div className="sec-head reveal">
      {eyebrow ? <span className="mono">{eyebrow}</span> : null}
      <h2 className="sec-title">{title}</h2>
      {body ? <p className="lead">{body}</p> : null}
    </div>
  );
}
