import HomeView from '../views/HomeView.vue'

// Le routeur est créé par vite-ssg (voir main.js)
export const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: {
      title: 'Coach sportive au Mans et en ligne | Cohésion Sportive – Chloé Douguedroit',
      description: 'Chloé Douguedroit, coach sportive diplômée au Mans (72) : coaching personnalisé à domicile et en ligne, programmes sur mesure, Pilates et renforcement musculaire. 50 € la séance.'
    },
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

export function setupRouterMeta(router) {
  // Côté navigateur uniquement : au pré-rendu, title/description viennent d'index.html
  if (import.meta.env.SSR) return
  router.beforeEach((to) => {
    if (to.meta.title) document.title = to.meta.title
    if (to.meta.description) updateMetaDescription(to.meta.description)
  })
}

function updateMetaDescription(description) {
  let descriptionTag = document.querySelector('meta[name="description"]')
  if (!descriptionTag) {
    descriptionTag = document.createElement('meta')
    descriptionTag.setAttribute('name', 'description')
    document.head.appendChild(descriptionTag)
  }
  descriptionTag.setAttribute('content', description)
}
