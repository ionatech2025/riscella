# Riscella multi-page React migration

This package contains the multi-page structure for the existing Riscella Vite/React site.

## 1. Install
From your existing project root:

npm install react-router-dom

## 2. Copy these files
Copy the contents of this package's `src/App.jsx`, `src/components/`, and `src/pages/`
into the matching locations in your existing project.

Do NOT replace your existing:
- src/data.js
- src/icons.jsx
- src/assets/
- existing CSS files

The new pages intentionally continue using the existing data exports and CSS class names.

## 3. Routes
/
 /about
 /products
 /solutions
 /compliance
 /how-to-order
 /contact

## 4. Important
The old IntersectionObserver in App.jsx is no longer needed because each section is now a real route.

The existing data-driven arrays such as CATEGORIES, BRANDS, CLIENTS, REGULATORY,
ADVANTAGES, STEPS, VALUES and TARGET_SECTORS remain the source of the corresponding
content.

## 5. Development
npm run dev

## 6. Hosting and RFQ submissions
The built site is hosting-provider neutral. Any static host can serve the Vite
build, provided it supports SPA fallback to `index.html` for routes such as
`/products` and `/contact`.

The repository includes a `_redirects` file for hosts such as Netlify and a
GitHub Pages `404.html` fallback. Other static hosts should configure their
equivalent rewrite from the listed application routes to `index.html`.

The RFQ form sends through `submitRfq()`. Choose a provider with
`VITE_RFQ_PROVIDER` before building. See `.env.example`.

- `web3forms`: set `VITE_RFQ_ACCESS_KEY` to the public access key. The file is uploaded with the form.
- `formspree`: set `VITE_RFQ_ENDPOINT` to the form URL, such as `https://formspree.io/f/your-id`.
- `endpoint`: POST the same multipart form to another hosted form service that accepts a browser upload.
- `netlify`: POST the form to Netlify Forms.
- `mailto`: open the visitor's email app. This is the default when no provider is configured. A mail app cannot receive the selected file automatically.

These providers accept the submission directly from the browser. Do not put private API keys in `VITE_` variables because Vite exposes them to the browser.

Product resources are served from `public/catalogues/`. Keep catalogue
filenames free of trailing spaces so download URLs remain reliable across
hosting providers.
