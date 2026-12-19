import { createRouter, createWebHistory } from 'vue-router'
import { hashTabs, plansTab } from '@/utils/plansTab'
import HomeView from '@/views/HomeView.vue'

// Lido do <title> do index.html antes da primeira navegação: o título padrão fica só lá
const defaultTitle = document.title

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
      path: '/documentos',
      component: () => import('@/views/ContractsView.vue'),
      meta: { title: 'Contratos - Duxnet' },
    },
    {
      name: 'faq',
      path: '/perguntas-frequentes',
      component: () => import('@/views/FaqView.vue'),
      meta: { title: 'Perguntas frequentes - Duxnet' },
    },
    // Endereços antigos, em inglês: quem tem o link salvo ou chega pela busca vai para o novo
    { path: '/documents', redirect: '/documentos' },
    { path: '/common-questions', redirect: '/perguntas-frequentes' },
    {
      // Canal executivo Duxnet Corporate (B2B): atmosfera própria, cápsula flutuante e rodapé integrado
      name: 'business',
      path: '/empresas',
      component: () => import('@/views/BusinessView.vue'),
      meta: { title: 'Duxnet Corporate - Atendimento Executivo', hideHeader: true, hideFooter: true },
    },
    {
      // Qualquer endereço que não existe
      name: 'not-found',
      path: '/:pathMatch(.*)*',
      component: () => import('@/views/NotFoundView.vue'),
      meta: { title: 'Página não encontrada - Duxnet' },
    },
  ],
  scrollBehavior(to, from, savedPosition) {
    // Ao trocar de página vai direto; dentro da mesma página segue a rolagem suave do CSS
    const behavior = to.path === from.path ? 'auto' : 'instant'
    if (savedPosition) return { ...savedPosition, behavior }

    const section = to.hash ? document.getElementById(to.hash.slice(1)) : null
    if (section) {
      // Respeita o scroll-mt-* da seção, para ela não ficar atrás do cabeçalho fixo
      let top = -(parseFloat(getComputedStyle(section).scrollMarginTop) || 0)
      // Soma os offsetTop em vez de medir na tela: assim não conta o deslocamento das animações
      // de entrada, que ainda vai sumir
      for (
        let element: HTMLElement | null = section;
        element;
        element = element.offsetParent as HTMLElement | null
      ) {
        top += element.offsetTop
      }
      return { top, behavior }
    }
    return { top: 0, behavior }
  },
})

// As partes de dentro das abas só existem com a aba aberta: abre antes de rolar até uma delas,
// também quando a pessoa chega direto pelo link ou usa o botão voltar
router.beforeEach((to) => {
  const tab = hashTabs[to.hash]
  if (tab) plansTab.value = tab
})

router.afterEach((to) => {
  document.title = typeof to.meta.title === 'string' ? to.meta.title : defaultTitle
})

export default router
