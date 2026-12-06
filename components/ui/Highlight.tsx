/**
 * Wraps the first occurrence of `phrase` inside `text` in the shared
 * `.em` highlight span. Used for the one approved blue phrase per H1 and
 * closing-CTA H2 (see DESIGN_SYSTEM.md) - every other heading has none.
 */
export function Highlighted({ text, phrase }: { text: string; phrase: string }) {
  const idx = text.indexOf(phrase);
  if (idx === -1) return <>{text}</>;
  return (
    <>
      {text.slice(0, idx)}
      <span className="em">{phrase}</span>
      {text.slice(idx + phrase.length)}
    </>
  );
}
