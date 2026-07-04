# Vishal Gupta — Portfolio

A single-page React portfolio for a Treasury IT Production Support Analyst, styled as
a live operations console (status ticker, terminal-style type, ops-card "systems" grid)
to match the actual subject matter — keeping banking platforms like Calypso and Finacle
running 24x7.

## Stack
- React 19 + Vite
- Plain CSS (CSS variables for theming, no framework)
- lucide-react for icons

## Run locally

```bash
npm install
npm run dev       # http://localhost:5173
```

## Build for production

```bash
npm run build      # outputs to dist/
npm run preview    # preview the production build
```

## Structure

```
src/
  components/
    StatusBar.jsx     # scrolling ops-console ticker (signature element)
    Nav.jsx            # sticky nav + mobile menu
    Hero.jsx
    About.jsx          # profile + competencies "log" panel
    Experience.jsx      # tabbed work history (RBL Bank / Pioneer Infotech / Botree)
    Systems.jsx         # platforms supported, in place of "projects"
    Education.jsx
    Contact.jsx
    Footer.jsx
  index.css            # design tokens (colors, type, spacing)
  App.jsx
```

## Customizing content

All resume content lives directly inside each component file as plain JS arrays/JSX —
no CMS or data layer. To update:
- **Work history** → edit the `JOBS` array in `src/components/Experience.jsx`
- **Platforms/systems** → edit the `SYSTEMS` array in `src/components/Systems.jsx`
- **Skills** → edit `STACK_GROUPS` in `src/components/About.jsx`
- **Contact details** → edit `src/components/Contact.jsx`

## Deploying

This is a static site after `npm run build` — drop the `dist/` folder onto Vercel,
Netlify, GitHub Pages, or any static host.
