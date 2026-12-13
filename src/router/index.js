import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'landing',
    component: () => import('@/views/LandingView.vue'),
    meta: { title: 'Início' },
  },
  {
    path: '/login',
    name: 'login',
    component: () => import('@/views/LoginView.vue'),
    meta: { title: 'Entrar' },
  },
  {
    path: '/',
    component: () => import('@/components/layout/AppLayout.vue'),
    children: [
      {
        path: 'dashboard',
        name: 'dashboard',
        component: () => import('@/views/DashboardView.vue'),
        meta: { title: 'Painel Geral' },
      },
      {
        path: 'representacoes',
        name: 'representacoes',
        component: () => import('@/views/RepresentacoesView.vue'),
        meta: { title: 'Representações' },
      },
      {
        path: 'eleicoes',
        name: 'eleicoes',
        component: () => import('@/views/EleicoesView.vue'),
        meta: { title: 'Eleições' },
      },
      {
        path: 'votacao',
        name: 'votacao',
        component: () => import('@/views/VotacaoView.vue'),
        meta: { title: 'Votação' },
      },
      {
        path: 'calendario',
        name: 'calendario',
        component: () => import('@/views/CalendarioView.vue'),
        meta: { title: 'Calendário' },
      },
      {
        path: 'atas',
        name: 'atas',
        component: () => import('@/views/AtasView.vue'),
        meta: { title: 'Atas' },
      },
      {
        path: 'usuarios',
        name: 'usuarios',
        component: () => import('@/views/UsuariosView.vue'),
        meta: { title: 'Usuários' },
      },
      {
        path: 'configuracoes',
        name: 'configuracoes',
        component: () => import('@/views/ConfiguracoesView.vue'),
        meta: { title: 'Configurações' },
      },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.afterEach((to) => {
  document.title = to.meta?.title ? `${to.meta.title} · UEPAHUB` : 'UEPAHUB'
})

export default router
