import { createRouter, createWebHistory } from 'vue-router';
import LoginView from '../views/LoginView.vue';
import RegisterView from '../views/RegisterView.vue';

import ClientLayout from '../layouts/ClientLayout.vue';
import HomeView from '../views/client/HomeView.vue';
import LichSuMuon from '../views/client/LichSuMuon.vue';
import ProfileView from '../views/client/ProfileView.vue';

import AdminLayout from '../layouts/AdminLayout.vue';
import AdminSach from '../views/admin/AdminSach.vue';
import AdminNXB from '../views/admin/AdminNXB.vue';
import AdminMuonSach from '../views/admin/AdminMuonSach.vue';
import AdminDocGia from '../views/admin/AdminDocGia.vue';

const routes = [
  { path: '/login', name: 'Login', component: LoginView },
  { path: '/register', name: 'Register', component: RegisterView },
  {
    path: '/',
    component: ClientLayout,
    children: [
      { path: '', name: 'Home', component: HomeView },
      { path: 'lich-su-muon', name: 'LichSuMuon', component: LichSuMuon, meta: { requiresDocGia: true } },
      { path: 'tai-khoan', name: 'Profile', component: ProfileView, meta: { requiresDocGia: true } }
    ]
  },
  {
    path: '/admin',
    component: AdminLayout,
    meta: { requiresAdmin: true },
    children: [
      { path: '', redirect: '/admin/sach' },
      { path: 'sach', name: 'AdminSach', component: AdminSach },
      { path: 'nxb', name: 'AdminNXB', component: AdminNXB },
      { path: 'muonsach', name: 'AdminMuonSach', component: AdminMuonSach },
      { path: 'docgia', name: 'AdminDocGia', component: AdminDocGia }
    ]
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');

  if (to.meta.requiresAdmin && (!token || role !== 'nhanvien')) {
    next('/login');
  } else if (to.meta.requiresDocGia && (!token || role !== 'docgia')) {
    next('/login');
  } else {
    next();
  }
});

export default router;