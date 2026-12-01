# SengekiWeb - Tattoo Artist Portfolio

A static portfolio website for a professional tattoo artist, built with Astro.

## Features

- 🖼️ **Gallery** - Filterable showcase of tattoo work
- 📄 **Bio Page** - Artist background and credentials
- 📞 **Contact** - Booking via Instagram DM, with a checklist of what to include
- 📱 **Responsive** - Works on all devices
- ⚡ **Fast** - Static site, optimized for performance
- 🎨 **Dark Theme** - Elegant dark design with gold accents
- 🇬🇷 **Bilingual** - English at `/`, Greek at `/el/`, with a language switcher in the nav

## Tech Stack

- **Framework:** Astro 5.x
- **Styling:** Custom CSS (no framework dependencies)
- **Deployment:** Cloudflare Pages (recommended)
- **No Database:** Fully static site

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
SengekiWeb/
├── src/
│   ├── i18n.ts                 # Language list and URL helpers
│   ├── layouts/
│   │   └── BaseLayout.astro    # Nav, footer, language switcher
│   ├── views/                  # Page content, English + Greek side by side
│   │   ├── Home.astro
│   │   ├── Gallery.astro
│   │   ├── Bio.astro
│   │   └── Contact.astro
│   └── pages/                  # Routes - thin wrappers around views
│       ├── index.astro, gallery.astro, bio.astro, contact.astro   # English
│       └── el/                 # Greek (same files, lang="el")
├── public/
│   ├── favicon.svg
│   └── *.jpg                   # Gallery images
├── astro.config.mjs
└── package.json
```

## Editing Content

All text lives in the `text = { en: {...}, el: {...} }` object at the top of
each file in `src/views/`. Edit both languages there; the English and Greek
pages update together. Nav and footer text is in `src/layouts/BaseLayout.astro`.

- **Bio** (`src/views/Bio.astro`) - replace the `[bracketed]` placeholders
- **Contact** (`src/views/Contact.astro`) - location, email, Instagram, hours, FAQ
- **Gallery** (`src/views/Gallery.astro`) - see below

### Add a Gallery Image

Put the photo in `public/` and add an entry to `galleryItems` in `src/views/Gallery.astro`:

```js
{
  src: '/dragon.jpg',
  category: 'traditional',          // must exist in categoryLabels
  title: { en: 'Dragon Back Piece', el: 'Δράκος στην πλάτη' },
},
```

New categories go in `categoryLabels` with an English and Greek name. Filter
buttons appear automatically once there is more than one category.

## Deployment (Cloudflare Pages)

```bash
# Install Wrangler CLI
npm install -g wrangler

# Login to Cloudflare
wrangler login

# Deploy
npm run build
wrangler pages deploy ./dist

# Or use Cloudflare Pages GitHub integration
# Settings → Pages → Connect Git → Select repo
```

## To Do

- [ ] Add real artist bio content
- [ ] Add real gallery images
- [x] Booking via Instagram DM (no form backend needed)
- [x] Add social media links
- [ ] Optimize images for web
- [ ] Add meta tags for SEO (set `site` in astro.config.mjs once the domain is known)
- [x] Greek version
- [x] Lightbox for gallery

## License

MIT

---

Built with ❤️ for Sengeki Tattoo Studio
