<template>
  <div>
    <h4 class="fw-bold text-primary mb-3">Lịch sử Mượn Sách của tôi</h4>

    <div class="card shadow-sm">
      <div class="card-body table-responsive">
        <table class="table table-hover align-middle">
          <thead class="table-light">
            <tr>
              <th>Tên Sách</th>
              <th>Ngày đăng ký / mượn</th>
              <th>Ngày trả</th>
              <th>Trạng thái</th>
              <th class="text-center">Thao tác</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in listMuon" :key="item._id">
              <td>
                <div class="fw-bold">{{ item.TenSach }}</div>
                <small class="text-muted">Mã sách: {{ item.MaSach }}</small>
              </td>
              <td>{{ formatDate(item.NgayMuon) }}</td>
              <td>{{ item.NgayTra ? formatDate(item.NgayTra) : '—' }}</td>
              <td>
                <span class="badge" :class="badgeClass(item.TrangThai)">
                  {{ item.TrangThai }}
                </span>
              </td>
              <td class="text-center">
                <button
                  v-if="item.TrangThai === 'Chờ duyệt'"
                  class="btn btn-sm btn-outline-danger"
                  @click="huyYeuCau(item._id)"
                >
                  Hủy yêu cầu
                </button>
                <span v-else class="text-muted small">—</span>
              </td>
            </tr>
            <tr v-if="listMuon.length === 0">
              <td colspan="5" class="text-center text-muted py-4">
                Bạn chưa mượn cuốn sách nào. <router-link to="/">Xem danh mục sách ngay!</router-link>
              </td>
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

const listMuon = ref([]);

const formatDate = (d) => (d ? new Date(d).toLocaleDateString('vi-VN') : '—');

const badgeClass = (status) => {
  switch (status) {
    case 'Chờ duyệt': return 'bg-warning text-dark';
    case 'Đang mượn': return 'bg-primary';
    case 'Đã trả': return 'bg-success';
    case 'Từ chối': return 'bg-danger';
    default: return 'bg-secondary';
  }
};

const fetchLichSu = async () => {
  const res = await api.get('/muonsach/ca-nhan');
  listMuon.value = res.data;
};

const huyYeuCau = async (id) => {
  if (!confirm('Bạn có chắc muốn hủy yêu cầu mượn sách này?')) return;
  try {
    await api.put(`/muonsach/huy/${id}`);
    fetchLichSu();
  } catch (err) {
    alert(err.response?.data?.message || 'Hủy yêu cầu thất bại!');
  }
};

onMounted(fetchLichSu);
</script>