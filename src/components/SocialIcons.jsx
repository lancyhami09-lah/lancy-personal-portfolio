import { socials } from '../data/content.js';
import { Linkedin, Instagram, Github, Mail } from './Icons.jsx';

const ALL = [
  { key: 'linkedin', label: 'LinkedIn', href: () => socials.linkedin, Icon: Linkedin },
  { key: 'instagram', label: 'Instagram', href: () => socials.instagram, Icon: Instagram },
  { key: 'github', label: 'GitHub', href: () => socials.github, Icon: Github },
  { key: 'email', label: 'Email', href: () => (socials.email ? `mailto:${socials.email}` : ''), Icon: Mail },
];

/** Only renders icons whose link is filled in. `only` picks which ones to show. */
export default function SocialIcons({ only, className = '' }) {
  const items = ALL.filter((i) => !only || only.includes(i.key))
    .map((i) => ({ ...i, url: i.href() }))
    .filter((i) => i.url);

  return (
    <ul className={`social-icons ${className}`} aria-label="Social media">
      {items.map(({ label, url, Icon }) => (
        <li key={label}>
          <a
            href={url}
            aria-label={label}
            {...(url.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          >
            <Icon size={18} />
          </a>
        </li>
      ))}
    </ul>
  );
}
