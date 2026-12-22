import { createRouter, createWebHistory } from 'vue-router'
import AdminLoginView from '../views/AdminLoginView.vue'
import CardapioView from '../views/CardapioView.vue'
import AdminDashboardView from '../views/AdminDashboardView.vue'


const router = createRouter({
	history: createWebHistory(import.meta.env.BASE_URL),

	routes: [
		{
			path: '/',
			component: CardapioView,
		},
		{
			path: '/admin',
			component: AdminLoginView,
		},
		{
			path: '/admin/dashboard',
			component: AdminDashboardView,
		},
	],
})

export default router

