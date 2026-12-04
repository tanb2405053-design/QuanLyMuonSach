<template>
  <div class="d-flex flex-column min-vh-100 bg-light">
    <!-- Navbar trên cùng -->
    <nav class="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm">
      <div class="container">
        <router-link to="/" class="navbar-brand fw-bold">
          <i class="bi bi-book-half me-2"></i>THƯ VIỆN TRỰC TUYẾN
        </router-link>

        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#clientNav">
          <span class="navbar-toggler-icon"></span>
        </button>

        <div class="collapse navbar-collapse" id="clientNav">
          <ul class="navbar-nav me-auto">
            <li class="nav-item">
              <router-link to="/" class="nav-link" active-class="active fw-semibold">
                Danh mục Sách
              </router-link>
            </li>
            <li class="nav-item" v-if="isLoggedIn">
              <router-link to="/lich-su-muon" class="nav-link" active-class="active fw-semibold">
                Lịch sử mượn sách
              </router-link>
            </li>
            <li class="nav-item" v-if="isLoggedIn">
              <router-link to="/tai-khoan" class="nav-link" active-class="active fw-semibold">
                Thông tin cá nhân
              </router-link>
            </li>
          </ul>

          <div class="d-flex align-items-center gap-2">
            <template v-if="isLoggedIn">
              <span class="text-white me-2 small">
                Xin chào, <strong>{{ user?.HoLot }} {{ user?.Ten }}</strong>
              </span>
              <button @click="logout" class="btn btn-outline-light btn-sm">
                <i class="bi bi-box-arrow-right me-1"></i>Đăng xuất
              </button>
            </template>
            <template v-else>
              <router-link to="/login" class="btn btn-light btn-sm fw-semibold text-primary">
                Đăng nhập
              </router-link>
              <router-link to="/register" class="btn btn-warning btn-sm fw-semibold">
                Đăng ký Độc giả
              </router-link>
            </template>
          </div>
        </div>
      </div>
    </nav>

    <!-- Nội dung chính -->
    <main class="container my-4 flex-grow-1">
      <router-view />
    </main>

    <!-- Footer -->
    <footer class="bg-white border-top py-3 text-center text-muted small">
      Hệ thống Quản lý Mượn Sách — MEVN Stack Project
    </footer>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const user = ref(JSON.parse(localStorage.getItem('user') || 'null'));
const role = ref(localStorage.getItem('role'));

const isLoggedIn = computed(() => !!localStorage.getItem('token') && role.value === 'docgia');

const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('role');
  localStorage.removeItem('user');
  router.push('/login');
};
</script>