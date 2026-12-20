/**
 * Image container (portraits, project screenshots, event / workshop photos).
 * - `src` set  → shows the image (cropped to fit, gentle hover zoom)
 * - `src` empty → renders NOTHING (no empty image boxes anywhere on the site)
 *
 * Exception: `monogram` — the Home portrait keeps its arch-shaped frame with a
 * monogram letter until the real photograph is added, so the hero layout holds.
 */
export default function Photo({ src, alt = '', mark = '', tone = 'camel', className = '', ratio, monogram = false }) {
  const style = ratio ? { aspectRatio: ratio } : undefined;

  if (src) {
    return (
      <figure className={`photo ${className}`} style={style}>
        <img src={src} alt={alt} loading="lazy" decoding="async" />
      </figure>
    );
  }

  if (!monogram) return null;

  return (
    <figure
      className={`photo photo--placeholder photo--${tone} ${className}`}
      style={style}
      aria-hidden="true"
    >
      <span className="photo__mark">{mark}</span>
    </figure>
  );
}
