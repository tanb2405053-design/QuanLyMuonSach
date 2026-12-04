<template>
  <div class="container d-flex justify-content-center align-items-center min-vh-100">
    <div class="card shadow p-4" style="width: 420px;">
      <h4 class="text-center text-primary fw-bold mb-3">
        <i class="bi bi-book-half me-2"></i>QUẢN LÝ MƯỢN SÁCH
      </h4>

      <!-- Tab chọn vai trò -->
      <ul class="nav nav-pills nav-fill mb-3">
        <li class="nav-item">
          <button class="nav-link" :class="{ active: role === 'docgia' }" @click="role = 'docgia'; error = ''">
            Độc giả
          </button>
        </li>
        <li class="nav-item">
          <button class="nav-link" :class="{ active: role === 'nhanvien' }" @click="role = 'nhanvien'; error = ''">
            Nhân viên / Admin
          </button>
        </li>
      </ul>

      <div v-if="error" class="alert alert-danger py-2">{{ error }}</div>

      <form @submit.prevent="handleLogin">
        <div class="mb-3" v-if="role === 'docgia'">
          <label class="form-label">Số điện thoại</label>
          <input v-model="form.DienThoai" type="text" class="form-control" required placeholder="Nhập số điện thoại" />
        </div>

        <div class="mb-3" v-else>
          <label class="form-label">Mã số nhân viên (MSNV)</label>
          <input v-model="form.MSNV" type="text" class="form-control" required placeholder="Ví dụ: NV001" />
        </div>

        <div class="mb-3">
          <label class="form-label">Mật khẩu</label>
          <input v-model="form.Password" type="password" class="form-control" required placeholder="Nhập mật khẩu" />
        </div>

        <button type="submit" class="btn btn-primary w-100 fw-semibold">Đăng nhập</button>
      </form>

      <div class="text-center mt-3 small">
        Chưa có tài khoản độc giả? <router-link to="/register" class="fw-semibold">Đăng ký ngay</router-link>
        <br />
        <router-link to="/" class="text-muted">← Quay về trang chủ</router-link>
      </div>
      
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import api from '../services/api';

const router = useRouter();
const role = ref('nhanvien');
const error = ref('');
const form = ref({ DienThoai: '', MSNV: '', Password: '' });

const handleLogin = async () => {
  try {
    error.value = '';
    const url = role.value === 'docgia' ? '/auth/docgia/login' : '/auth/nhanvien/login';
    const payload = role.value === 'docgia'
      ? { DienThoai: form.value.DienThoai, Password: form.value.Password }
      : { MSNV: form.value.MSNV, Password: form.value.Password };

    const res = await api.post(url, payload);
    localStorage.setItem('token', res.data.token);
    localStorage.setItem('role', role.value);
    localStorage.setItem('user', JSON.stringify(res.data.user));

    if (role.value === 'nhanvien') {
      router.push('/admin/sach');
    } else {
      router.push('/');
    }
  } catch (err) {
    error.value = err.response?.data?.message || 'Đăng nhập thất bại!';
  }
};
</script>