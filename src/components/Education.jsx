import { education } from '../data/content.js';
import { GraduationCap } from './Icons.jsx';
import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';

export default function Education() {
  return (
    <section id="education" className="section theme-rubine" aria-labelledby="education-title">
      <div className="container education__grid">
        <SectionHeading
          number="05"
          eyebrow="Education"
          title="MY LEARNING JOURNEY"
          accent="JOURNEY"
          id="education-title"
        />

        <ol className="edu-timeline">
          {education.map((item, i) => (
            <Reveal as="li" delay={i * 110} className="edu-item" key={`${item.stage}-${item.title}`}>
              <span className="edu-item__marker" aria-hidden="true">
                <GraduationCap size={16} />
              </span>
              <article className="edu-card">
                {item.stage && <p className="edu-card__stage script">{item.stage}</p>}
                <h3 className="edu-card__degree">{item.title}</h3>
                {item.institution && <p className="edu-card__inst">{item.institution}</p>}

                {(item.period || item.status || item.score) && (
                  <ul className="edu-card__facts">
                    {item.period && <li>{item.period}</li>}
                    {item.status && <li className="is-status">{item.status}</li>}
                    {item.score && (
                      <li className="is-score">
                        {item.scoreLabel && <small>{item.scoreLabel}</small>}
                        {item.score}
                      </li>
                    )}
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
