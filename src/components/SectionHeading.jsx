import Reveal from './Reveal.jsx';

/**
 * Editorial section heading: small numbered eyebrow + oversized serif title.
 * `accent` (optional) is a word/phrase inside `title` that is set in italic.
 */
export default function SectionHeading({ number, eyebrow, title, accent, id, className = '' }) {
  let content = title;
  if (accent && title.includes(accent)) {
    const [before, after] = title.split(accent);
    content = (
      <>
        {before}
        <em>{accent}</em>
        {after}
      </>
    );
  }

  return (
    <Reveal className={`section-heading ${className}`}>
      <p className="eyebrow">
        <span className="eyebrow__num">{number}</span>
        <span className="eyebrow__line" aria-hidden="true" />
        <span>{eyebrow}</span>
      </p>
      <h2 className="section-title" id={id}>
        {content}
      </h2>
    </Reveal>
  );
}
