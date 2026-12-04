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

    <main class="container my-4 flex-grow-1">
      <router-view />
    </main>

    <footer class="bg-dark text-light pt-4 pb-3 mt-auto">
      <div class="container">
        <div class="row g-4">
          <div class="col-md-5">
            <h6 class="fw-bold text-uppercase text-warning mb-2">
              <i class="bi bi-book-half me-2"></i>Thư Viện Trực Tuyến
            </h6>
            <p class="small text-secondary mb-0">
              Hệ thống tra cứu và đăng ký mượn sách trực tuyến nhanh chóng, tiện lợi dành cho độc giả và cán bộ thư viện.
            </p>
          </div>
          <div class="col-md-3">
            <h6 class="fw-bold text-uppercase mb-2">Liên kết nhanh</h6>
            <ul class="list-unstyled small mb-0">
              <li class="mb-1">
                <router-link to="/" class="text-secondary text-decoration-none">Danh mục Sách</router-link>
              </li>
              <li class="mb-1" v-if="isLoggedIn">
                <router-link to="/lich-su-muon" class="text-secondary text-decoration-none">Lịch sử mượn sách</router-link>
              </li>
              <li v-if="!isLoggedIn">
                <router-link to="/login" class="text-secondary text-decoration-none">Đăng nhập / Đăng ký</router-link>
              </li>
            </ul>
          </div>
          <div class="col-md-4">
            <h6 class="fw-bold text-uppercase mb-2">Liên hệ & Hỗ trợ</h6>
            <ul class="list-unstyled small text-secondary mb-0">
              <li class="mb-1"><i class="bi bi-geo-alt me-2"></i>Khu II, Đường 3/2, Ninh Kiều, Cần Thơ</li>
              <li class="mb-1"><i class="bi bi-telephone me-2"></i>(0292) 3832 663</li>
              <li><i class="bi bi-clock me-2"></i>Thứ 2 – Thứ 7: 07:30 – 17:00</li>
            </ul>
          </div>
        </div>
        <hr class="border-secondary my-3" />
        <div class="text-center small text-secondary">
          &copy; 2026 Hệ thống Quản lý Mượn Sách — Phát triển bởi <strong>Huỳnh Thanh Tân</strong>
        </div>
      </div>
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