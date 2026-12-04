<template>
  <div class="d-flex min-vh-100">
    <!-- Sidebar bên trái -->
    <div class="bg-dark text-white p-3 d-flex flex-column" style="width: 260px;">
      <h5 class="text-center fw-bold text-warning border-bottom pb-3 mb-3">
        <i class="bi bi-shield-lock me-2"></i>TRANG QUẢN TRỊ
      </h5>

      <ul class="nav nav-pills flex-column gap-2 mb-auto">
        <li class="nav-item">
          <router-link to="/admin/sach" class="nav-link text-white" active-class="active bg-primary">
            <i class="bi bi-book me-2"></i>Quản lý Sách
          </router-link>
        </li>
        <li class="nav-item">
          <router-link to="/admin/nxb" class="nav-link text-white" active-class="active bg-primary">
            <i class="bi bi-building me-2"></i>Quản lý Nhà xuất bản
          </router-link>
        </li>
        <li class="nav-item">
          <router-link to="/admin/muonsach" class="nav-link text-white" active-class="active bg-primary">
            <i class="bi bi-journal-check me-2"></i>Theo dõi Mượn sách
          </router-link>
        </li>
        <li class="nav-item">
          <router-link to="/admin/docgia" class="nav-link text-white" active-class="active bg-primary">
            <i class="bi bi-people me-2"></i>Quản lý Độc giả
          </router-link>
        </li>
      </ul>

      <div class="border-top pt-3">
        <div class="small text-secondary mb-2">
          Xin chào, <strong class="text-white">{{ user?.HoTenNV || 'Admin' }}</strong>
        </div>
        <button @click="logout" class="btn btn-outline-danger btn-sm w-100">
          <i class="bi bi-box-arrow-right me-1"></i>Đăng xuất
        </button>
      </div>
    </div>

    <!-- Nội dung chính bên phải -->
    <div class="flex-grow-1 bg-light p-4">
      <router-view />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const user = ref(JSON.parse(localStorage.getItem('user') || '{}'));

const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('role');
  localStorage.removeItem('user');
  router.push('/login');
};
</script>