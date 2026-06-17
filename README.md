# 🏛️ Veridian Gallery Collective

An elite, high-performance digital ecosystem dedicated to fine art discovery and curation. This Single Page Application (SPA) features curated exhibition catalogs, detailed artwork inspect modes, customizable patron wishlists, and direct curator contact options.

---

## 🚀 Key Features

- **🏛️ Exhibition Showcase**: Sleek bento-grid layouts showing current exhibitions (Modern Masters, Contemporary Visions, and Timeless Classics) using premium, locally stored artwork.
- **🎨 Artist Portfolios**: Discover featured masters, their movements (e.g., *Emerald Abstractionism*, *Neo-Verdant Minimalism*), and browse their individual rosters.
- **🖼️ Masterpiece Inspection**: High-fidelity detail views for 40 curated works displaying medium, year of composition, and atrium location.
- **❤️ Patron Wishlist**: A private vault persisted in `localStorage` allowing collectors to save and organize pieces for private curation review.
- **✉️ Curator Desk**: Direct inquiry terminal featuring client-side form validation and success telemetry.
- **⚡ Zero-Latency Performance**: Optimized for fast-load times and zero rendering freezes.

---

## ⚡ Performance Optimizations

1. **Local mock data layer**: Replaced all external APIs (such as jsonplaceholder) with statically compiled datasets to eliminate runtime network latency.
2. **Non-blocking Typography**: Removed blocking `@import` web fonts from the CSS pipeline and integrated non-blocking `<link>` tags with `display=swap` to avoid blocking first contentful paint (FCP).
3. **Advanced Image Compression**: All hero assets and 40 artwork files have been compressed (from ~76MB down to **2.85MB** total, average **~71KB** each) using `sharp` pipelines to minimize transfer size.
4. **Scroll To Top**: Custom inline router component automatically resets scroll viewport position back to the starting position on every route transition.

---

## 📁 Project Structure

```bash
Veridian-Gallery/
├── public/                 # Static public assets
│   ├── artworks/           # 40 compressed local artwork files (art-1 to art-40)
│   ├── contemporary_visions.png
│   ├── hero_bg.png
│   ├── modern_masters.png
│   └── timeless_classics.png
├── src/
│   ├── components/         # Reusable UI elements (Navbar, Footer, Cards)
│   ├── context/            # PatronWishlistContext (wishlist state & localStorage persistence)
│   ├── data/               # Consolidated static data models (artists, artworks)
│   ├── hooks/              # Custom hooks (useAsync, useArtists, useArtworks)
│   ├── pages/              # Routed pages (Exhibitions, Artists, Detail, Wishlist, Contact)
│   ├── services/           # Data services (fetching local mock data)
│   ├── utils/              # Data mappers & helpers
│   ├── App.tsx             # App entry, router definition & inline ScrollToTop helper
│   ├── main.tsx            # DOM initialization
│   ├── types.ts            # Centralized TypeScript interface contracts
│   └── index.css           # Core styling and animations
├── vercel.json             # Vercel deployment rewrite rules
├── vite.config.ts          # Vite configuration
└── tsconfig.json           # TypeScript configuration
```

---

## 🛠️ Local Development

### Prerequisites
- **Node.js** (v18 or higher recommended)
- **npm** or **yarn**

### Installation
1. Clone the repository and navigate to the project directory:
   ```bash
   cd "New lp"
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Open your browser and navigate to `http://localhost:3000`.

---

## 📦 Deploying to Vercel

The project is pre-configured and verified for hosting on **Vercel**.

### SPA Routing Rule
A **`vercel.json`** file has been created in the root directory:
```json
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```
> **Note**: This rule redirects all deep links (e.g. `/artists`, `/wishlist`, `/contact`) to `index.html` at runtime so the client-side router (`react-router-dom`) handles them correctly on page refresh instead of displaying a Vercel 404 page.

### Deploy Steps
1. Push the repository to GitHub, GitLab, or Bitbucket.
2. Import the project into your Vercel Dashboard.
3. Vercel will automatically detect the **Vite** configuration:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build` (outputs compilation to `dist/`)
   - **Output Directory**: `dist`
4. Click **Deploy**.
