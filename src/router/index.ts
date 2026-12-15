import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'

const defaultTitle = 'Duxnet - internet ultra rápida'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      name: 'home',
      path: '/',
      component: HomeView,
    },
    {
      name: 'contracts',
      path: '/contratos',
      component: () => import('@/views/ContractsView.vue'),
      meta: { title: 'Contratos - Duxnet' },
    },
    {
      name: 'faq',
      path: '/perguntas-frequentes',
      component: () => import('@/views/FaqView.vue'),
      meta: { title: 'Perguntas frequentes - Duxnet' },
    },
  ],
  scrollBehavior(to, from, savedPosition) {
    // Ao trocar de página vai direto; dentro da mesma página segue a rolagem suave do CSS
    const behavior = to.path === from.path ? 'auto' : 'instant'
    if (savedPosition) return { ...savedPosition, behavior }

    const section = to.hash ? document.getElementById(to.hash.slice(1)) : null
    if (section) {
      // Respeita o scroll-mt-* da seção, para ela não ficar atrás do cabeçalho fixo
      const top = parseFloat(getComputedStyle(section).scrollMarginTop) || 0
      return { el: section, top, behavior }
    }
    return { top: 0, behavior }
  },
})

router.afterEach((to) => {
  document.title = typeof to.meta.title === 'string' ? to.meta.title : defaultTitle
})

export default router
