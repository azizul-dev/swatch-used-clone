# Used Swatches: page clone

A responsive recreation of [swatchvintage.nl/pages/used-swatches](https://swatchvintage.nl/pages/used-swatches), built with React and Vite as a timed recruitment assessment.

**Live demo:** https://swatch-clone.vercel.app

> Practice project. Not affiliated with SwatchVintage. Nothing is sold and no form sends data.

![Desktop hero](docs/screenshots/desktop-hero.jpg)

## Features

- Sticky navigation with mega menus and a magnetic hover effect
- Year finder: dropdown, scrollable year chips, previous/next arrows
- Live product search
- Wishlist and cart panel (demo)
- Auto-scrolling review marquee that pauses on hover
- Animations respect the reduced motion setting
- Responsive layout for desktop, tablet and mobile

## Screenshots

### Desktop

| Release year menu | Mood collections |
| --- | --- |
| ![Mega menu](docs/screenshots/desktop-menu.jpg) | ![Mood cards](docs/screenshots/desktop-moods.jpg) |

| Year finder | Just arrived |
| --- | --- |
| ![Year finder](docs/screenshots/desktop-year-finder.jpg) | ![Just arrived](docs/screenshots/desktop-arrivals.jpg) |

![Footer](docs/screenshots/desktop-footer.jpg)

### Mobile

| Home | Menu | Year finder |
| --- | --- | --- |
| ![Mobile home](docs/screenshots/mobile-hero.jpg) | ![Mobile menu](docs/screenshots/mobile-menu.jpg) | ![Mobile year finder](docs/screenshots/mobile-year-finder.jpg) |

## Tech stack

- React 19
- Vite 7
- Plain CSS (grid, flexbox, media queries)
- Deployed on Vercel
- Built with AI assistance (Claude Code)

## Run locally

Requires Node.js 20.19 or newer.

```bash
npm install
```

```bash
npm run dev
```

## Project structure

```text
src/
  App.jsx       page layout, cart/wishlist state, footer
  Header.jsx    search, navigation, mega menus
  Sections.jsx  moods, colors, year finder, arrivals, reviews
  data.js       page content
  years.js      watches grouped by release year
  index.css     styles and breakpoints
```

## Differences from the original

- Each year shows up to 4 watches, and the archive ends at 2021
- Sign-in, chat, checkout and policy links are placeholders
- Company details are placeholder text
- Images are loaded from the original site's CDN and belong to their owners
