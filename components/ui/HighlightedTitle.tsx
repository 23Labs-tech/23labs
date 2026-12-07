type HighlightedTitleProps = {
  title: string;
  highlight?: string;
};

/**
 * Renders a heading's text with one phrase in the accent blue (`.em`).
 *
 * - If `highlight` is a phrase inside `title`, that phrase is wrapped in place.
 * - Otherwise `highlight` is appended after `title` (the older title + highlight
 *   pattern used across the site), so existing data keeps rendering the same.
 *
 * The heading's text content is identical either way, so this never changes
 * what search engines read.
 */
export function HighlightedTitle({ title, highlight }: HighlightedTitleProps) {
  if (!highlight) return <>{title}</>;

  const index = title.indexOf(highlight);
  if (index === -1) {
    return (
      <>
        {title}
        <span className="em">{highlight}</span>
      </>
    );
  }

  return (
    <>
      {title.slice(0, index)}
      <span className="em">{highlight}</span>
      {title.slice(index + highlight.length)}
    </>
  );
}
