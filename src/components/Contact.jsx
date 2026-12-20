import { contact, socials, site } from '../data/content.js';
import { Github, Linkedin, LeetCode, Mail, ArrowUpRight } from './Icons.jsx';
import Reveal from './Reveal.jsx';

/* The four contact options. Every one is a real, clickable link. */
const channels = [
  {
    label: 'Email',
    value: socials.email,
    href: `mailto:${socials.email}`,
    Icon: Mail,
  },
  {
    label: 'LinkedIn',
    value: 'lancy-hamiliya',
    href: socials.linkedin,
    Icon: Linkedin,
  },
  {
    label: 'GitHub',
    value: 'lancyhami09-lah',
    href: socials.github,
    Icon: Github,
  },
  {
    label: 'LeetCode',
    value: 'LancyHamiliya',
    href: socials.leetcode,
    Icon: LeetCode,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="section theme-roast contact" aria-labelledby="contact-title">
      <div className="container contact__grid">
        <Reveal className="contact__copy">
          <p className="eyebrow">
            <span className="eyebrow__num">07</span>
            <span className="eyebrow__line" aria-hidden="true" />
            <span>Contact</span>
          </p>
          <h2 className="section-title contact__title" id="contact-title">
            {contact.headingLead} <em>{contact.headingAccent}</em>
          </h2>
          <p className="contact__lead">{contact.description}</p>
        </Reveal>

        <Reveal delay={140}>
          <ul className="contact__links">
            {channels.map(({ label, value, href, Icon }) => (
              <li key={label}>
                <a
                  className="contact-card"
                  href={href}
                  {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  <span className="contact-card__icon">
                    <Icon size={22} />
                  </span>
                  <span className="contact-card__text">
                    <small>{label}</small>
                    <span>{value}</span>
                  </span>
                  <ArrowUpRight size={18} className="contact-card__arrow" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <footer className="container">
        <div className="footer">
          <p className="footer__credit">Designed &amp; Built by {site.name}.</p>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>
    </section>
  );
}
