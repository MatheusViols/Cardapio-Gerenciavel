import { createRouter, createWebHistory } from 'vue-router'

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

