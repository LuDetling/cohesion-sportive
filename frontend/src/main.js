import './assets/main.css'

import { ViteSSG } from 'vite-ssg'
import { library } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faLinkedinIn, faInstagram } from '@fortawesome/free-brands-svg-icons'
import { faCalendarDays } from '@fortawesome/free-solid-svg-icons'

import App from './App.vue'
import { routes, setupRouterMeta } from './router'

// Icônes utilisées sur le site (footer + bouton Calendly)
library.add(faLinkedinIn, faInstagram, faCalendarDays)

// vite-ssg pré-rend la page en HTML au build (meilleur référencement),
// puis Vue prend le relais côté navigateur.
export const createApp = ViteSSG(
  App,
  { routes, base: import.meta.env.BASE_URL },
  ({ app, router, head }) => {
    // Sans ça, le pré-rendu écrit <html lang="en">
    head?.push({ htmlAttrs: { lang: 'fr' } })
    app.component('font-awesome-icon', FontAwesomeIcon)
    setupRouterMeta(router)
  },
)
