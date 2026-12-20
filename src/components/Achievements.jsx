import { milestoneCategories } from '../data/content.js';
import { Award, GraduationCap, ArrowUpRight } from './Icons.jsx';
import Photo from './Photo.jsx';
import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';

const icons = { award: Award, cap: GraduationCap };

/**
 * One entry. A photo appears ONLY in categories that allow images (events, workshops)
 * and only once a real image has been added — otherwise the card is typography only.
 */
function MilestoneCard({ item, category }) {
  const hasPhoto = Boolean(category.images && item.image);
  const hasSublist = Array.isArray(item.sublist) && item.sublist.length > 0;
  const Icon = icons[category.icon];

  return (
    <article className={`mile-card ${item.wide ? 'mile-card--wide' : ''}`}>
      {hasPhoto && (
        <Photo src={item.image} alt={item.title} ratio="16 / 10" className="mile-card__photo" />
      )}

      <div className="mile-card__body">
        <div className="mile-card__top">
          {Icon ? (
            <span className="mile-card__icon">
              <Icon size={20} />
            </span>
          ) : (
            <span className="dots" aria-hidden="true">
              <i /> <i /> <i />
            </span>
          )}
          {item.badge && <span className="mile-card__badge">{item.badge}</span>}
        </div>

        <h4 className="mile-card__title">{item.title}</h4>
        {item.subtitle && <p className="mile-card__subtitle">{item.subtitle}</p>}

        {item.meta && item.meta.length > 0 && (
          <dl className="mile-card__meta">
            {item.meta.map((m) => (
              <div key={m.label}>
                <dt>{m.label}</dt>
                <dd>{m.value}</dd>
              </div>
            ))}
          </dl>
        )}

        {hasSublist && (
          <ul className="mile-chips" aria-label={item.title}>
            {item.sublist.map((s) => (
              <li key={s.name}>
                {s.link ? (
                  <a href={s.link} target="_blank" rel="noopener noreferrer">
                    {s.name} <ArrowUpRight size={14} />
                  </a>
                ) : (
                  <span>{s.name}</span>
                )}
              </li>
            ))}
          </ul>
        )}

        {item.link && (
          <a className="mile-card__link" href={item.link} target="_blank" rel="noopener noreferrer">
            {item.linkLabel || 'View document'} <ArrowUpRight size={16} />
          </a>
        )}
      </div>
    </article>
  );
}

export default function Achievements() {
  return (
    <section id="achievements" className="section theme-cream" aria-labelledby="achievements-title">
      <div className="container">
        <SectionHeading
          number="06"
          eyebrow="Achievements"
          title="MILESTONES & EXPLORATIONS"
          accent="EXPLORATIONS"
          id="achievements-title"
        />

        <div className="mile-cats">
          {milestoneCategories.map((cat, i) => (
            <Reveal
              as="section"
              delay={(i % 2) * 100}
              className={`mile-cat mile-cat--${cat.tone} mile-cat--${cat.id}`}
              aria-labelledby={`cat-${cat.id}`}
              key={cat.id}
            >
              <header className="mile-cat__head">
                <span className="mile-cat__letter" aria-hidden="true">
                  {cat.letter}
                </span>
                <h3 className="mile-cat__label" id={`cat-${cat.id}`}>
                  {cat.label}
                </h3>
                <span className="mile-cat__count">{String(cat.items.length).padStart(2, '0')}</span>
              </header>

              <div className="mile-grid">
                {cat.items.map((item) => (
                  <MilestoneCard item={item} category={cat} key={item.title} />
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
