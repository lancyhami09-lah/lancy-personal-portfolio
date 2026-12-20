# Lancy Hamiliya — Editorial Portfolio

React + Vite + plain CSS. Only two runtime/dev needs: `react`, `react-dom`, `vite`, `@vitejs/plugin-react`.
Icons are inline SVG (no icon library).

## Run it

Requires Node.js 20.19+ (or 22.12+).

```bash
npm install
npm run dev        # opens http://localhost:5173
npm run build      # production build into /dist
npm run preview    # preview the production build
```

## Where to change things

Almost everything is in **`src/data/content.js`**.

| What | Where |
| --- | --- |
| Home portrait | put the photo in `public/images/`, then `images.heroPortrait: img('portrait.jpg')` (until then the arch shows an “L” monogram) |
| Project screenshots | each project's `image: img('picrx.png')` — no image box appears until you set one |
| Event / workshop photos | `image: img('file.jpg')` on an item in categories A and B only |
| Project GitHub / live links | each project's `github` and `live` (empty = not a link) |
| Project tech tags | each project's `tags` (only BloodBridge is filled — Java, Spring Boot, MySQL) |
| Contact links | `socials.email`, `linkedin`, `github`, `leetcode` (the four Contact cards) |
| Home icon row | LinkedIn + Instagram (`socials.instagram`); Instagram is not used in Contact |
| Experience (4 entries) | `experience[]` — add `period`, `description`, `details`, `tags`; empty fields stay hidden |
| Education timeline (3 stages) | `education[]` — `period`, `status`, `scoreLabel`, `score` |
| Milestones (4 categories) | `milestoneCategories[]` → `items[]` — edit `meta` rows, `badge`, `subtitle` |
| Certificate / event / award photos | each item's `image: img('file.jpg')` (placeholder shows until set) |
| Supporting documents | each item's `link: 'https://…'` (shows a View document link) |
| Hindi exam certificates | `sublist[]` inside the Hindi item — one `image` / `link` per exam |
| Contact form | `contact.formEndpoint` (see below) |
| Colours | CSS variables at the top of `src/styles/base.css` |

## Contact form

There is no form: no submission service is configured, so none is shown. To add one later, create a Formspree (or similar) endpoint and ask for the form to be restored.

## Structure

```
src/
  data/content.js        all editable content
  components/            Navbar, Hero, About, Skills, Projects, Experience,
                         Education, Achievements, Contact, Photo, Reveal, ...
  hooks/                 useInView (reveal), useScrollSpy (active nav link)
  styles/                base.css, nav.css, hero.css, sections.css
public/images/           your photos and screenshots
```

Deploying to a sub-path (e.g. GitHub Pages)? Set `base` in `vite.config.js`.
