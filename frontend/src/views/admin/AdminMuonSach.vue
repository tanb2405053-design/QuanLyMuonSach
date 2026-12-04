<template>
  <div>
    <div class="d-flex justify-content-between align-items-center mb-3">
      <h4 class="fw-bold text-primary mb-0">Theo dõi Mượn / Trả sách</h4>
      <select v-model="filterStatus" class="form-select w-auto">
        <option value="">Tất cả trạng thái</option>
        <option value="Chờ duyệt">Chờ duyệt</option>
        <option value="Đang mượn">Đang mượn</option>
        <option value="Đã trả">Đã trả</option>
        <option value="Từ chối">Từ chối</option>
      </select>
    </div>

    <div class="card shadow-sm">
      <div class="card-body table-responsive">
        <table class="table table-hover align-middle">
          <thead class="table-light">
            <tr>
              <th>Độc giả</th>
              <th>Tên Sách</th>
              <th>Ngày mượn</th>
              <th>Ngày trả</th>
              <th>Người duyệt</th>
              <th>Trạng thái</th>
              <th class="text-center" style="width: 190px;">Thao tác</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in filteredList" :key="item._id">
              <td>
                <div class="fw-bold">{{ item.TenDocGia }}</div>
                <small class="text-muted">{{ item.MaDocGia }}</small>
              </td>
              <td>
                <div class="fw-semibold">{{ item.TenSach }}</div>
                <small class="text-muted">{{ item.MaSach }}</small>
              </td>
              <td>{{ formatDate(item.NgayMuon) }}</td>
              <td>{{ item.NgayTra ? formatDate(item.NgayTra) : '—' }}</td>
              <td>{{ item.TenNhanVien }}</td>
              <td>
                <span class="badge" :class="badgeClass(item.TrangThai)">
                  {{ item.TrangThai }}
                </span>
              </td>
              <td class="text-center">
                <template v-if="item.TrangThai === 'Chờ duyệt'">
                  <button class="btn btn-sm btn-success me-1" @click="xuLyPhieu('duyet', item._id)">
                    Duyệt
                  </button>
                  <button class="btn btn-sm btn-outline-danger" @click="xuLyPhieu('tuchoi', item._id)">
                    Từ chối
                  </button>
                </template>
                <template v-else-if="item.TrangThai === 'Đang mượn'">
                  <button class="btn btn-sm btn-primary" @click="xuLyPhieu('tra', item._id)">
                    Xác nhận trả
                  </button>
                </template>
                <span v-else class="text-muted small">Hoàn tất</span>
              </td>
            </tr>
            <tr v-if="filteredList.length === 0">
              <td colspan="7" class="text-center text-muted py-3">Không có phiếu mượn nào</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import api from '../../services/api';

const listMuon = ref([]);
const filterStatus = ref('');

const filteredList = computed(() => {
  if (!filterStatus.value) return listMuon.value;
  return listMuon.value.filter(i => i.TrangThai === filterStatus.value);
});

const formatDate = (dateStr) => {
  if (!dateStr) return '—';
  return new Date(dateStr).toLocaleDateString('vi-VN');
};

const badgeClass = (status) => {
  switch (status) {
    case 'Chờ duyệt': return 'bg-warning text-dark';
    case 'Đang mượn': return 'bg-primary';
    case 'Đã trả': return 'bg-success';
    case 'Từ chối': return 'bg-danger';
    default: return 'bg-secondary';
  }
};

const fetchMuonSach = async () => {
  const res = await api.get('/muonsach');
  listMuon.value = res.data;
};

const xuLyPhieu = async (action, id) => {
  const msgMap = {
    duyet: 'Xác nhận duyệt cho độc giả mượn cuốn sách này?',
    tra: 'Xác nhận độc giả đã trả sách?',
    tuchoi: 'Từ chối yêu cầu mượn sách này?'
  };
  if (!confirm(msgMap[action])) return;

  try {
    await api.put(`/muonsach/${action}/${id}`);
    fetchMuonSach();
  } catch (err) {
    alert(err.response?.data?.message || 'Thao tác thất bại!');
  }
};

onMounted(fetchMuonSach);
</script>