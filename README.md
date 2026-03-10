# Jetwing Travels Clone — React + Tailwind CSS

A high-fidelity clone of [jetwingtravels.com](https://jetwingtravels.com) built with React + Vite + Tailwind CSS.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Open browser
# http://localhost:5173
```

---

## 📂 Project Structure

```
src/
├── components/
│   ├── Header.jsx          ← Sticky nav with scroll effect + mobile menu
│   ├── Hero.jsx            ← Auto-slideshow hero with CTA buttons
│   ├── About.jsx           ← About section with stats icons
│   ├── Journeys.jsx        ← Journey type grid (8 cards)
│   ├── Destinations.jsx    ← Filterable destinations grid
│   ├── Tours.jsx           ← Featured tours cards
│   ├── Hotels.jsx          ← Featured hotels grid
│   ├── Promotions.jsx      ← Promotions + enquiry form
│   ├── Testimonials.jsx    ← Rotating testimonials slider
│   ├── Blog.jsx            ← Blog posts grid
│   └── Footer.jsx          ← Full footer with newsletter
│
├── data/
│   ├── journeysData.js
│   ├── destinationsData.js
│   ├── toursData.js
│   ├── hotelsData.js
│   ├── promotionsData.js
│   ├── blogsData.js
│   └── testimonialsData.js
│
├── App.jsx                 ← Assembles all components
├── index.css               ← Tailwind + custom styles
└── main.jsx                ← Entry point
```

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| `jetPrimary` | `#C8902A` (gold) |
| `jetDark` | `#1a1a1a` |
| `jetGray` | `#333333` |
| `jetLight` | `#f8f5f0` |
| `jetGreen` | `#2a6049` |
| Font Display | Playfair Display |
| Font Body | Raleway |

---

## 📦 Build for Production

```bash
npm run build
```

Output goes to `dist/` folder — ready to deploy on Netlify, Vercel, or any static host.

---

## 🌐 Deploy to Netlify

1. Run `npm run build`
2. Drag & drop the `dist/` folder to [netlify.com/drop](https://netlify.com/drop)

---

*Images are loaded directly from jetwingtravels.com CDN. Replace with local assets for production use.*
