import { experience } from '../data/content.js';
import { Briefcase } from './Icons.jsx';
import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';

export default function Experience() {
  return (
    <section id="experience" className="section theme-cream" aria-labelledby="experience-title">
      <div className="container">
        <SectionHeading
          number="04"
          eyebrow="Experience"
          title="WHERE I'M GROWING"
          accent="GROWING"
          id="experience-title"
        />

        <ol className="timeline">
          {experience.map((item, i) => (
            <Reveal as="li" delay={i * 100} className="timeline__item" key={item.org}>
              <span className="timeline__marker" aria-hidden="true">
                <Briefcase size={16} />
              </span>
              <article className="exp-card">
                <div className="exp-card__head">
                  <p className="script exp-card__role">{item.role}</p>
                  {item.kind && <span className="exp-card__kind">{item.kind}</span>}
                </div>
                <h3 className="exp-card__org">{item.org}</h3>
                {item.place && <p className="exp-card__place">{item.place}</p>}
                {item.period && <p className="exp-card__period">{item.period}</p>}
                {item.description && <p className="exp-card__desc">{item.description}</p>}

                {item.details.length > 0 && (
                  <ul className="exp-card__details">
                    {item.details.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                )}
                {item.tags.length > 0 && (
                  <ul className="tags tags--light" aria-label="Highlights">
                    {item.tags.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                )}
              </article>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
