import { about } from '../data/content.js';
import Reveal from './Reveal.jsx';

export default function About() {
  return (
    <section id="about" className="section theme-rubine" aria-labelledby="about-title">
      <div className="container about__grid">
        <Reveal className="about__head">
          <p className="eyebrow">
            <span className="eyebrow__num">01</span>
            <span className="eyebrow__line" aria-hidden="true" />
            <span>About</span>
          </p>
          <h2 className="section-title section-title--xl" id="about-title">
            WHO AM <em>I?</em>
          </h2>
          <p className="script about__script" aria-hidden="true">
            learning by doing
          </p>
        </Reveal>

        <div className="about__copy">
          <Reveal delay={120} className="about__text">
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>

          <Reveal delay={200}>
            <ul className="chips" aria-label="Highlights">
              {about.labels.map((label) => (
                <li className="chip" key={label}>
                  {label}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
