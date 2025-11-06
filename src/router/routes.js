const routes = [
  {
    path: '/',
    component: () => import('layouts/MainLayout.vue'),
    children: 
    [
      { path: '', component: () => import('pages/IndexPage.vue') },
      { path: 'noveKnjige', component: () => import('pages/NoveKnjigePage.vue') },
      { path: 'login', component: () => import('pages/LoginPage.vue') },
      { path: 'lokacija', component: () => import('pages/LokacijaPage.vue') },
      { path: 'sveKnjige', component: () => import('pages/PopisKnjigaPage.vue') },
      { path: 'search', component: () => import('pages/PretrazivanjePage.vue') },
      { path: 'register', component: () => import('pages/RegistracijaPage.vue') },
      { path: 'TestPage', component: () => import('pages/TestPage.vue')},
      { path: 'Test1Page', component: () => import('pages/Test1Page.vue')}
    ],
  },

  // Always leave this as last one,
  // but you can also remove it
  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/ErrorNotFound.vue'),
  },
]

export default routes
