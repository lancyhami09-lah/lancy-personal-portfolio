import { hero, images } from '../data/content.js';
import Photo from './Photo.jsx';
import SocialIcons from './SocialIcons.jsx';
import { ArrowRight } from './Icons.jsx';

export default function Hero() {
  return (
    <section id="home" className={`hero theme-cream ${images.heroPortrait ? 'hero--cutout' : ''}`} aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="hero__eyebrow">
            <span className="script">Hello there</span>
            <span className="hero__eyebrow-line" aria-hidden="true" />
            <span className="eyebrow-caps">{hero.eyebrow} · {new Date().getFullYear()}</span>
          </p>

          <h1 className="hero__headline" id="hero-title">
            {hero.headline.map((line, i) => (
              <span className={`line ${i % 2 === 1 ? 'line--accent' : ''}`} key={line}>
                <span style={{ '--i': i }}>{line}</span>
              </span>
            ))}
          </h1>

          <div className="hero__intro">
            <p className="hero__lead">{hero.intro}</p>
            <p className="hero__desc">{hero.description}</p>
            <div className="hero__actions">
              <a className="btn btn--primary" href="#projects">
                Explore My Work <ArrowRight size={18} />
              </a>
              <a className="btn btn--ghost" href="#contact">
                Let&apos;s Connect
              </a>
            </div>
          </div>
        </div>

        <div className={`hero__visual ${images.heroPortrait ? 'hero__visual--cutout' : ''}`}>
          <div className={`hero__portrait-wrap ${images.heroPortrait ? 'hero__portrait-wrap--cutout' : ''}`}>
            {images.heroPortrait ? (
              <>
                {/* soft decorative arch sitting behind the cutout */}
                <span className="hero__shape" aria-hidden="true" />
                <img
                  className="hero__cutout"
                  src={images.heroPortrait}
                  srcSet={`${images.heroPortrait} 1x, ${images.heroPortrait2x} 2x`}
                  width={images.heroPortraitSize.width}
                  height={images.heroPortraitSize.height}
                  alt="Portrait of Lancy Hamiliya"
                  decoding="async"
                  fetchpriority="high"
                />
              </>
            ) : (
              <>
                <span className="hero__ring" aria-hidden="true" />
                <Photo
                  src=""
                  alt="Portrait of Lancy Hamiliya"
                  mark="L"
                  tone="camel"
                  className="hero__portrait"
                  monogram
                />
              </>
            )}
            <span className="hero__script script" aria-hidden="true">
              {hero.portraitScript}
              <svg viewBox="0 0 90 60" className="hero__arrow" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                <path d="M4 8c18 2 40 8 52 26 4 6 7 12 9 18" />
                <path d="M54 46l11 8 6-12" />
              </svg>
            </span>
            <span className="dots hero__dots" aria-hidden="true">
              <i /> <i /> <i />
            </span>
          </div>
        </div>
      </div>

      <div className="container hero__bottom">
        <SocialIcons only={['linkedin', 'instagram']} />
        <a href="#about" className="hero__scroll" aria-label="Scroll to About section">
          <span>Scroll</span>
          <span className="hero__scroll-line" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
