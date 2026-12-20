import { skillGroups } from '../data/content.js';
import { iconMap } from './Icons.jsx';
import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';

export default function Skills() {
  return (
    <section id="skills" className="section theme-cream" aria-labelledby="skills-title">
      <div className="container">
        <SectionHeading number="02" eyebrow="Skills" title="MY TOOLKIT" accent="TOOLKIT" id="skills-title" />

        <div className="skills__grid">
          {skillGroups.map((group, i) => {
            const Icon = iconMap[group.icon];
            return (
              <Reveal
                as="article"
                delay={i * 90}
                className={`skill-card skill-card--${group.tone}`}
                key={group.title}
              >
                <div className="skill-card__top">
                  <span className="skill-card__icon">{Icon && <Icon size={22} />}</span>
                  <span className="skill-card__num">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <h3>{group.title}</h3>
                <ul className="skill-card__list">
                  {group.items.map((item) => (
                    <li key={item.name}>
                      <span>{item.name}</span>
                      {item.note && <em>{item.note}</em>}
                    </li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
