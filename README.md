# Koe 声 — React Landing Page

A modular, component-based React landing page for a fictional audio-first language learning app.

## Project Structure

```
koe-react/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Button/
│   │   │   ├── Button.jsx
│   │   │   ├── Button.css
│   │   │   └── index.js
│   │   ├── Navbar/
│   │   ├── Hero/
│   │   ├── SocialProof/
│   │   ├── Problem/
│   │   ├── HowItWorks/
│   │   ├── Features/
│   │   ├── Testimonial/
│   │   ├── Pricing/
│   │   ├── FinalCTA/
│   │   ├── Footer/
│   │   └── index.js          # Central exports
│   ├── styles/
│   │   └── globals.css       # CSS variables & reset
│   ├── App.jsx
│   └── index.js
├── package.json
└── README.md
```

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

```bash
# Navigate to project folder
cd koe-react

# Install dependencies
npm install

# Start development server
npm start
```

The app will open at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

This creates an optimized build in the `build/` folder.

## Component Usage

All components accept props for customization:

```jsx
import { Hero, Features, Pricing } from './components';

// Use with default content
<Hero />

// Or customize with props
<Hero 
  headline="Your custom headline"
  subheadline="Your custom subheadline"
  primaryCta="Get Started"
/>
```

## Available Components

| Component | Props |
|-----------|-------|
| `Navbar` | — |
| `Hero` | `headline`, `subheadline`, `primaryCta`, `secondaryCta`, `secondaryCtaHref` |
| `SocialProof` | `learners`, `countries`, `rating` |
| `Problem` | `headline`, `paragraphs`, `conclusion`, `kanjiLarge`, `kanjiOverlay` |
| `HowItWorks` | `headline`, `subheadline`, `steps` |
| `Features` | `headline`, `subheadline`, `features` |
| `Testimonial` | `quote`, `author`, `detail` |
| `Pricing` | `headline`, `subheadline`, `plans` |
| `FinalCTA` | `headline`, `subheadline`, `cta`, `backgroundKanji` |
| `Footer` | `links`, `year` |
| `Button` | `variant`, `href`, `onClick`, `fullWidth`, `className` |

## Expanding the Project

### Adding New Sections

1. Create a new folder in `src/components/`:
```
src/components/NewSection/
├── NewSection.jsx
├── NewSection.css
└── index.js
```

2. Export from `src/components/index.js`:
```js
export { default as NewSection } from './NewSection';
```

3. Import and use in `App.jsx`:
```jsx
import { NewSection } from './components';
```

### Adding Pages (with React Router)

```bash
npm install react-router-dom
```

Then create a `pages/` folder and set up routing in `App.jsx`.

## Design Tokens

CSS variables are defined in `src/styles/globals.css`:

```css
:root {
  --red: #8B0000;
  --red-light: #A31621;
  --black: #1A1A1A;
  --white: #FAF8F5;
  --tan: #D6CFC7;
  --tan-dark: #C9C0B5;
  --grey: #6B6560;

  --font-heading: 'Cormorant Garamond', serif;
  --font-body: 'Zen Kaku Gothic New', sans-serif;
}
```

## Deployment

### GitHub Pages

```bash
npm install gh-pages --save-dev
```

Add to `package.json`:
```json
{
  "homepage": "https://yourusername.github.io/koe-react",
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d build"
  }
}
```

Then run:
```bash
npm run deploy
```

### Vercel / Netlify

Just connect your GitHub repo — they auto-detect React apps.

## License

Portfolio/concept project. Feel free to use as inspiration.

---

Built with React 18 • Designed as a UX/UI portfolio piece
