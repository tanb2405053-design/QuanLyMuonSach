<template>
  <div>
    <h4 class="fw-bold text-primary mb-3">Danh sách Độc giả</h4>

    <div class="card shadow-sm">
      <div class="card-body table-responsive">
        <table class="table table-hover align-middle">
          <thead class="table-light">
            <tr>
              <th>Mã Độc giả</th>
              <th>Họ và Tên</th>
              <th>Ngày sinh</th>
              <th>Phái</th>
              <th>Số điện thoại</th>
              <th>Địa chỉ</th>
              <th class="text-center" style="width: 100px;">Thao tác</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="dg in listDocGia" :key="dg._id">
              <td class="fw-bold">{{ dg.MaDocGia }}</td>
              <td>{{ dg.HoLot }} {{ dg.Ten }}</td>
              <td>{{ dg.NgaySinh ? new Date(dg.NgaySinh).toLocaleDateString('vi-VN') : '—' }}</td>
              <td>{{ dg.Phai || '—' }}</td>
              <td>{{ dg.DienThoai }}</td>
              <td>{{ dg.DiaChi || '—' }}</td>
              <td class="text-center">
                <button class="btn btn-sm btn-danger" @click="deleteDocGia(dg._id)">
                  <i class="bi bi-trash"></i>
                </button>
              </td>
            </tr>
            <tr v-if="listDocGia.length === 0">
              <td colspan="7" class="text-center text-muted py-3">Chưa có độc giả nào đăng ký</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import api from '../../services/api';

const listDocGia = ref([]);

const fetchDocGia = async () => {
  const res = await api.get('/users/docgia');
  listDocGia.value = res.data;
};

const deleteDocGia = async (id) => {
  if (!confirm('Bạn có chắc muốn xóa tài khoản độc giả này?')) return;
  try {
    await api.delete(`/users/docgia/${id}`);
    fetchDocGia();
  } catch (err) {
    alert(err.response?.data?.message || 'Xóa thất bại!');
  }
};

onMounted(fetchDocGia);
</script>