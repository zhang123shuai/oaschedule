import Vue from 'vue'
import VueRouter from 'vue-router'
import home from '../views/home.vue'
// import page1 from '../views/page1.vue'
// import page2 from '../views/page2.vue'
// import page3 from '../views/page3.vue'
// import page4 from '../views/page4.vue'

Vue.use(VueRouter)

const routes = [
  {
    path: '/',
    name: 'home',
    redirect: '/schedule',
    component: home,
    children: [{
      path: '/schedule',
      name: 'home',
      component: home,
    }]
  },
  // {
  //   path: '/',
  //   name: 'home',
  //   redirect: '/page1',
  //   component: home,
  //   children: [
  //     {
  //       path: '/page1',
  //       name: 'page1',
  //       component: page1
  //     },
  //     {
  //       path: '/page2',
  //       name: 'page2',
  //       component: page2
  //     },
  //     {
  //       path: '/page3',
  //       name: 'page3',
  //       component: page3
  //     },
  //     {
  //       path: '/page4',
  //       name: 'page4',
  //       component: page4
  //     },
  //   ]
  // },
]

const router = new VueRouter({
  routes
})

export default router
