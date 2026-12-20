/* ==========================================================================
   LANCY — PORTFOLIO CONTENT
   --------------------------------------------------------------------------
   Everything you will want to edit lives in this one file.

   IMAGES
   1. Copy your photo / screenshot into  public/images/
   2. Put its file name inside img('...') below, e.g.  img('portrait.jpg')
   3. Leave img('') (or an empty string) to keep the elegant placeholder.

   LINKS
   Leave a link as '' and it will not be rendered as a clickable link,
   so there are never any broken links on the page.
   ========================================================================== */

// Turns a file name in public/images into a working URL (or '' for placeholder)
const img = (file) => (file ? `${import.meta.env.BASE_URL}images/${file}` : '');

/* ------------------------------ BASIC INFO ------------------------------ */
export const site = {
  name: 'Lancy Hamiliya',
  firstName: 'Lancy',
  year: new Date().getFullYear(),
};

/* ------------------------------ NAVIGATION ------------------------------ */
export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

/* ------------------------------- SOCIALS -------------------------------- */
export const socials = {
  email: 'lancyhami09@gmail.com',
  linkedin: 'https://www.linkedin.com/in/lancy-hamiliya-51294b381/',
  github: 'https://github.com/lancyhami09-lah',
  leetcode: 'https://leetcode.com/u/LancyHamiliya/',
  // Used only by the small icon row on the Home page (not in the Contact section).
  instagram: 'https://www.instagram.com/lan_hami07/',
};

/* -------------------------------- IMAGES -------------------------------- */
// Home portrait: transparent-background PNG cutout (408 x 461). Used exactly as supplied.
// Set to img('') to fall back to the monogram arch.
export const images = {
  heroPortrait: img('lancy-portrait.png'),
  // 2x version (816 x 922): same photo, Lanczos-resampled + very light sharpening for retina screens.
  heroPortrait2x: img('lancy-portrait@2x.png'),
  heroPortraitSize: { width: 408, height: 461 },
};

/* --------------------------------- HERO --------------------------------- */
export const hero = {
  eyebrow: 'Personal Portfolio',
  headline: ['Technology,', 'Creativity &', 'Everything', 'In Between.'],
  intro:
    "Hi, I'm Lancy — a Computer Science student exploring the intersection of technology, creativity and real-world problem solving.",
  description:
    'Full-stack development, AI, design and storytelling — I learn by building, collaborating and turning curiosity into something real.',
  portraitScript: 'Creative Thinker',
};

/* --------------------------------- ABOUT -------------------------------- */
export const about = {
  paragraphs: [
    "I'm a Computer Science student who enjoys exploring ideas beyond the classroom. From experimenting with technology and building projects to communication, design and creative storytelling, I love learning by doing.",
    "I'm interested in how technology can solve real problems, how creativity can make experiences meaningful and how collaboration can turn ideas into something bigger.",
  ],
  labels: ['Technology Explorer', 'Creative Thinker', 'Team Collaborator', 'Lifelong Learner'],
};

/* --------------------------------- SKILLS ------------------------------- */
// icon: 'code' | 'globe' | 'wrench' | 'sparkles'   tone: 'white' | 'rubine' | 'camel' | 'tamarind'
export const skillGroups = [
  {
    title: 'Programming',
    icon: 'code',
    tone: 'white',
    items: [{ name: 'C' }, { name: 'C++' }, { name: 'Python' }],
  },
  {
    title: 'Web Development',
    icon: 'globe',
    tone: 'rubine',
    items: [
      { name: 'HTML' },
      { name: 'CSS' },
      { name: 'JavaScript' },
      { name: 'Full-stack Development', note: 'currently learning' },
    ],
  },
  {
    title: 'Tools',
    icon: 'wrench',
    tone: 'camel',
    items: [
      { name: 'GitHub' },
      { name: 'VS Code' },
      { name: 'Power BI' },
      { name: 'Microsoft Office' },
      { name: 'Canva' },
    ],
  },
  {
    title: 'Beyond Technology',
    icon: 'sparkles',
    tone: 'tamarind',
    items: [
      { name: 'Communication' },
      { name: 'Team Collaboration' },
      { name: 'Presentation Design' },
      { name: 'Creative Thinking' },
      { name: 'Content Creation' },
    ],
  },
];

/* -------------------------------- PROJECTS ------------------------------ */
// image: img('file.png') for a screenshot.  github / live: '' = no link yet.
// tags: only list technologies you have verified for that project.
export const projects = [
  {
    name: 'PicRx',
    label: 'Healthcare',
    description:
      'A healthcare-focused project designed to make prescription information more accessible through a digital experience.',
    tags: [],
    image: img(''),
    github: '',
    live: '',
  },
  {
    name: 'SenseAI',
    label: 'Artificial Intelligence',
    description: 'An AI-focused collaborative project developed with a friend.',
    tags: [],
    image: img(''),
    github: '',
    live: '',
  },
  {
    name: 'SkillCred',
    label: 'Smart India Hackathon · SIH26087',
    description:
      'A project associated with Smart India Hackathon problem statement SIH26087.',
    tags: [],
    image: img(''),
    github: '',
    live: '',
  },
  {
    name: 'Cropizon',
    label: 'AgriTech · GeoImpathon',
    description: 'An agricultural technology project associated with GeoImpathon.',
    tags: [],
    image: img(''),
    github: '',
    live: '',
  },
  {
    name: 'BloodBridge',
    label: 'Web Application',
    description: 'A blood donation-related web application developed using Java, Spring Boot and MySQL.',
    tags: ['Java', 'Spring Boot', 'MySQL'],
    image: img(''),
    github: '',
    live: '',
  },
  {
    name: 'Donum',
    label: 'Database & Application',
    description: 'A project involving database integration and application development.',
    tags: [],
    image: img(''),
    github: '',
    live: '',
  },
  {
    name: 'NexCare',
    label: 'Healthcare',
    description:
      'A healthcare-focused project exploring smarter hospital recommendations based on factors such as bed availability, doctors, resources and emergency requirements.',
    tags: [],
    image: img(''),
    github: '',
    live: '',
  },
];

/* ------------------------------- EXPERIENCE ----------------------------- */
// kind:    small label on the card, e.g. 'Professional' / 'Leadership' (hidden while empty)
// place:   organisation / institution line under the name (hidden while empty)
// period:  e.g. 'Jan 2026 – Present' (hidden while empty — no dates are shown until you add them)
// description / details / tags: all hidden while empty
export const experience = [
  {
    org: '8 Queens',
    role: 'Full Stack Development Intern',
    kind: 'Professional',
    place: '',
    period: '',
    description: 'Currently gaining practical exposure to full-stack development.',
    details: [],
    tags: [],
  },
  {
    org: 'Cognifyz',
    role: 'Intern',
    kind: 'Professional',
    place: '',
    period: '',
    description: '',
    details: [],
    tags: [],
  },
  {
    org: 'TIE Club — Think in English',
    role: 'Vice President',
    kind: 'Leadership',
    place: '',
    period: '',
    description:
      'Serving as Vice President, where leadership, communication, teamwork and collaboration come together.',
    details: [],
    tags: ['Leadership', 'Communication', 'Teamwork', 'Collaboration'],
  },
  {
    org: 'Career and Development Club',
    role: 'Executive Member',
    kind: 'Leadership',
    place: 'Dhaanish Ahmed College of Engineering',
    period: '',
    description: '',
    details: [],
    tags: [],
  },
];

/* ------------------------------- EDUCATION ------------------------------ */
// A timeline, oldest first. Every field except `title` is optional and hidden while empty.
// stage: small script label   score: shown as a pill together with scoreLabel
export const education = [
  {
    stage: 'School Education',
    title: '10th Grade',
    institution: "St. John's Matriculation Higher Secondary School",
    period: '', // add the years if you like
    status: '',
    scoreLabel: 'Score',
    score: '77.2%',
  },
  {
    stage: 'Higher Secondary Education',
    title: '12th Grade',
    institution: "St. John's Matriculation Higher Secondary School",
    period: '2024–2025',
    status: '',
    scoreLabel: 'Score',
    score: '76%',
  },
  {
    stage: 'Undergraduate Education',
    title: 'B.E. Computer Science and Engineering',
    institution: 'Dhaanish Ahmed College of Engineering',
    period: '2025–2029',
    status: 'Ongoing',
    scoreLabel: 'CGPA',
    score: '8.82',
  },
];

/* ------------------------------ MILESTONES ------------------------------ */
/* Four categories.  tone: 'rubine' | 'camel' | 'tamarind' | 'white'
   images: true  → A (events) and B (workshops) show a photo when an item has `image`.
   images: false → C (awards) and D (certifications) stay image-free by design.
   Each item can have:
     title, subtitle
     badge   – small pill, e.g. 'Participant'
     meta    – list of { label, value } rows
     sublist – list of { name, link } for grouped certificates (e.g. Hindi exams)
     image   – img('file.jpg') event / workshop photo (only used where images: true).
               While empty, NO image box is shown — the card is simply text.
     link    – URL of a supporting document or certificate (hidden while empty)
     linkLabel – text of that link
   No wins or ranks are claimed unless you add them yourself. */
export const milestoneCategories = [
  {
    id: 'events',
    letter: 'A',
    label: 'Hackathons, Symposiums & Project Events',
    tone: 'rubine',
    images: true,
    items: [
      {
        title: "Explorer Thesis — Retro Fest'26",
        badge: 'Participant',
        meta: [
          { label: 'Institution', value: 'SRM Institute of Science and Technology, Vadapalani' },
          { label: 'Event', value: 'Paper Presentation' },
        ],
        image: img(''),
        link: '',
      },
      {
        title: 'V Medithon 2.0',
        badge: 'Participant',
        meta: [
          { label: 'Institution', value: 'Vellore Institute of Technology, Chennai' },
          { label: 'Event', value: '24-hour Medical Hackathon' },
        ],
        image: img(''),
        link: '',
      },
      {
        title: "Crispo'26",
        badge: 'Participant',
        meta: [
          {
            label: 'Institution',
            value: 'Neoprence Sri Bhavani College of Technology, College of Engineering and Technology',
          },
          { label: 'Event', value: 'Project Expo' },
        ],
        image: img(''),
        link: '',
      },
      {
        title: 'GeoImpathon 1.0',
        badge: 'Participant',
        meta: [
          { label: 'Institution', value: 'SRM Institute of Science and Technology, Kattankulathur' },
        ],
        image: img(''),
        link: '',
      },
      {
        title: "UNSCRIPTED '26",
        badge: '',
        meta: [
          { label: 'Institution', value: 'Vellore Institute of Technology, Chennai' },
          { label: 'Event', value: 'AI Hackathon' },
          { label: 'Project developed', value: 'PicRx' },
        ],
        image: img(''),
        link: '',
      },
      // From the earlier version of this portfolio — edit the details or delete if not needed.
      {
        title: "Hack in Hills'26",
        badge: '',
        meta: [],
        image: img(''),
        link: '',
      },
      {
        title: 'Smart India Hackathon',
        badge: '',
        meta: [{ label: 'Participation', value: 'Smart India Hackathon-related participation' }],
        image: img(''),
        link: '',
      },
    ],
  },
  {
    id: 'workshops',
    letter: 'B',
    label: 'Workshops',
    tone: 'camel',
    images: true,
    items: [
      {
        title: "TEXAS '26",
        badge: '',
        meta: [
          { label: 'Institution', value: 'SRM Institute of Science and Technology, Ramapuram' },
          { label: 'Date', value: '24 February 2026' },
          { label: 'Topic', value: 'Data Visualization' },
          { label: 'Learning', value: 'Power BI' },
        ],
        image: img(''),
        link: '',
      },
    ],
  },
  {
    id: 'awards',
    letter: 'C',
    label: 'Awards & Recognition',
    tone: 'tamarind',
    images: false,
    icon: 'award',
    items: [
      {
        title: 'Rajya Puraskar Award',
        badge: '',
        meta: [{ label: 'Awarded by', value: 'The Bharat Scouts and Guides' }],
        link: '',
      },
    ],
  },
  {
    id: 'certifications',
    letter: 'D',
    label: 'Certifications & Additional Qualifications',
    tone: 'white',
    images: false,
    icon: 'cap',
    items: [
      {
        title: 'Mindbox',
        subtitle: 'Statement of Accomplishment in Communication Design',
        badge: '',
        meta: [],
        link: '',
      },
      {
        title: 'C++ Programming',
        subtitle: 'SoloLearn.org certificate',
        badge: '',
        meta: [],
        link: '',
      },
      // From the earlier version of this portfolio — edit the details or delete if not needed.
      {
        title: 'IBM SkillsBuild',
        subtitle: 'AI Automation',
        badge: '',
        meta: [],
        link: '',
      },
      {
        title: 'Hindi Examinations',
        wide: true,
        badge: '',
        meta: [],
        sublist: [
          { name: 'Parichay', link: '' },
          { name: 'Prathmik', link: '' },
          { name: 'Madhyama', link: '' },
          { name: 'Rashtrabhasha', link: '' },
          { name: 'Praveshika', link: '' },
        ],
        link: '',
      },
      {
        title: 'Diploma in Tailoring',
        badge: 'First Class',
        meta: [{ label: 'Score', value: '86%' }],
        link: '',
      },
    ],
  },
];

/* -------------------------------- CONTACT ------------------------------- */
// Heading is shown in two parts; the second part is set in italic.
export const contact = {
  headingLead: "Let's Connect & Create",
  headingAccent: 'Something Meaningful.',
  description: "Have an interesting idea, project or opportunity? I'd love to connect.",
};
