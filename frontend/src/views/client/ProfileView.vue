<template>
  <div class="row justify-content-center">
    <div class="col-md-7">
      <div class="card shadow-sm p-4">
        <h4 class="fw-bold text-primary mb-3">Thông tin Tài khoản Độc giả</h4>

        <form @submit.prevent="updateProfile" class="row g-3">
          <div class="col-md-6">
            <label class="form-label">Mã Độc giả</label>
            <input :value="form.MaDocGia" type="text" class="form-control bg-light" disabled />
          </div>
          <div class="col-md-6">
            <label class="form-label">Số điện thoại</label>
            <input :value="form.DienThoai" type="text" class="form-control bg-light" disabled />
          </div>
          <div class="col-md-6">
            <label class="form-label">Họ lót</label>
            <input v-model="form.HoLot" type="text" class="form-control" required />
          </div>
          <div class="col-md-6">
            <label class="form-label">Tên</label>
            <input v-model="form.Ten" type="text" class="form-control" required />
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
            <input v-model="form.DiaChi" type="text" class="form-control" />
          </div>
          <div class="col-12">
            <button type="submit" class="btn btn-primary fw-semibold">Lưu thay đổi</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import api from '../../services/api';

const form = ref({
  MaDocGia: '', HoLot: '', Ten: '', NgaySinh: '', Phai: 'Nam', DiaChi: '', DienThoai: ''
});

onMounted(() => {
  const saved = JSON.parse(localStorage.getItem('user') || '{}');
  form.value = {
    ...saved,
    NgaySinh: saved.NgaySinh ? saved.NgaySinh.slice(0, 10) : ''
  };
});

const updateProfile = async () => {
  try {
    const res = await api.put('/users/docgia/profile', form.value);
    localStorage.setItem('user', JSON.stringify(res.data.user));
    alert(res.data.message);
  } catch (err) {
    alert(err.response?.data?.message || 'Cập nhật thất bại!');
  }
};
</script>