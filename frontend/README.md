# Cohésion Sportive – site vitrine

Site one-page (Vue 3 + Vite) de Chloé Douguedroit, coach sportive au Mans.
La page est pré-rendue en HTML au build (vite-ssg) pour le référencement.

## Commandes

```sh
npm install        # installer les dépendances (Node 20.19+)
npm run dev        # serveur de développement
npm run build      # build de production dans dist/ (HTML pré-rendu + sitemap.xml daté du jour)
npm run preview    # tester le build en local
npm run images     # convertir les PNG/JPG/GIF de src/assets/images en WebP + régénérer public/og-image.jpg
```

## Configuration

Le formulaire de contact passe par EmailJS : renseigner dans `.env`
`VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID` et `VITE_EMAILJS_PUBLIC_KEY`.

## SEO

- Titre, description, Open Graph et données structurées : `index.html`
- Pages du sitemap : `SITEMAP_PATHS` dans `vite.config.js`
