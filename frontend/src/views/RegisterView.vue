<template>
  <div class="container d-flex justify-content-center align-items-center min-vh-100 py-4">
    <div class="card shadow p-4" style="width: 520px;">
      <h4 class="text-center text-primary fw-bold mb-3">
        <i class="bi bi-person-plus-fill me-2"></i>ĐĂNG KÝ TÀI KHOẢN ĐỘC GIẢ
      </h4>

      <div v-if="error" class="alert alert-danger py-2">{{ error }}</div>

      <form @submit.prevent="handleRegister" class="row g-3">
        <div class="col-md-6">
          <label class="form-label">Họ lót <span class="text-danger">*</span></label>
          <input v-model="form.HoLot" type="text" class="form-control" required placeholder="VD: Nguyễn Văn" />
        </div>
        <div class="col-md-6">
          <label class="form-label">Tên <span class="text-danger">*</span></label>
          <input v-model="form.Ten" type="text" class="form-control" required placeholder="VD: An" />
        </div>
        <div class="col-md-6">
          <label class="form-label">Số điện thoại <span class="text-danger">*</span></label>
          <input v-model="form.DienThoai" type="text" class="form-control" required placeholder="Dùng để đăng nhập" />
        </div>
        <div class="col-md-6">
          <label class="form-label">Mật khẩu <span class="text-danger">*</span></label>
          <input v-model="form.Password" type="password" class="form-control" required placeholder="Nhập mật khẩu" />
        </div>
        <div class="col-md-6">
          <label class="form-label">Ngày sinh</label>
          <input v-model="form.NgaySinh" type="date" class="form-control" />
        </div>
        <div class="col-md-6">
          <label class="form-label">Phái</label>
          <select v-model="form.Phai" class="form-select">
            <option value="Nam">Nam</option>
            <option value="Nữ">Nữ</option>
          </select>
        </div>
        <div class="col-12">
          <label class="form-label">Địa chỉ</label>
          <input v-model="form.DiaChi" type="text" class="form-control" placeholder="Nhập địa chỉ liên hệ" />
        </div>

        <div class="col-12">
          <button type="submit" class="btn btn-primary w-100 fw-semibold">Đăng ký tài khoản</button>
        </div>
      </form>

      <div class="text-center mt-3 small">
        Đã có tài khoản? <router-link to="/login" class="fw-semibold">Đăng nhập ngay</router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import api from '../services/api';

const router = useRouter();
const error = ref('');
const form = ref({
  MaDocGia: 'DG' + Math.floor(1000 + Math.random() * 9000),
  HoLot: '',
  Ten: '',
  NgaySinh: '',
  Phai: 'Nam',
  DiaChi: '',
  DienThoai: '',
  Password: ''
});

const handleRegister = async () => {
  try {
    error.value = '';
    await api.post('/auth/docgia/register', form.value);
    alert('Đăng ký thành công! Vui lòng đăng nhập bằng số điện thoại.');
    router.push('/login');
  } catch (err) {
    error.value = err.response?.data?.message || 'Đăng ký thất bại!';
  }
};
</script>