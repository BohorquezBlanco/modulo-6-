import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/Homeview.vue'
import LoginView from '@/views/LoginView.vue'
import RegisterView from '@/views/RegisterView.vue'

import DiplomadoList from '@/views/diplomado/DiplomadoList.vue'
import ModuloList from '@/views/modulo/ModuloList.vue'

import { isLogin } from '@/services/authService';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [

    {
      path: '/',
      name: 'home',
      component: HomeView,
    },

    {
      path: '/about',
      name: 'about',
      component: () => import('../views/AboutView.vue'),
    },

    {
      path: '/register',
      name: 'register',
      component: RegisterView,
    },

    {
      path: '/login',
      name: 'login',
      component: LoginView,
    },

    //  DIPLOMADOS
    {
      path: '/diplomados',
      name: 'diplomados',
      component: DiplomadoList,
      meta: { requiresAuth: true },
    },

    //  MODULOS POR DIPLOMADO
    {
      path: '/diplomados/:id/modulos',
      name: 'diplomadoModulos',
      component: ModuloList,
      props: true,
      meta: { requiresAuth: true },
    }

  ],
});


router.beforeEach((to, from, next) => {
  if (to.path === '/login' && isLogin()) {
    next('/')
  } else if (to.meta.requiresAuth && !isLogin()) {
    next('/login')
  } else {
    next()
  }
});

export default router;