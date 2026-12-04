<template>
  <div>
    <div class="d-flex justify-content-between align-items-center mb-3">
      <h4 class="fw-bold text-primary mb-0">Quản lý Sách</h4>
      <button class="btn btn-primary" @click="openModal()">
        <i class="bi bi-plus-circle me-1"></i>Thêm Sách mới
      </button>
    </div>

    <!-- Thanh tìm kiếm -->
    <div class="mb-3" style="max-width: 350px;">
      <input v-model="search" type="text" class="form-control" placeholder="Tìm kiếm theo tên hoặc mã sách..." />
    </div>

    <!-- Bảng danh sách Sách -->
    <div class="card shadow-sm">
      <div class="card-body table-responsive">
        <table class="table table-hover align-middle">
          <thead class="table-light">
            <tr>
              <th>Ảnh</th>
              <th>Mã Sách</th>
              <th>Tên Sách</th>
              <th>Tác giả / Nguồn gốc</th>
              <th>Nhà xuất bản</th>
              <th>Đơn giá</th>
              <th>Số quyển</th>
              <th class="text-center" style="width: 130px;">Thao tác</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="s in filteredSach" :key="s._id">
              <td>
                <img 
                  :src="s.HinhAnh || 'https://dummyimage.com/50x70/dee2e6/6c757d.png&text=Book'" 
                  @error="$event.target.src = 'https://dummyimage.com/50x70/dee2e6/6c757d.png&text=Book'"
                  alt="cover" 
                  class="rounded border" 
                  style="width: 45px; height: 60px; object-fit: cover;" 
                />
              </td>
              <td class="fw-bold">{{ s.MaSach }}</td>
              <td>{{ s.TenSach }}</td>
              <td>{{ s.NguonGoc_TacGia }}</td>
              <td>{{ getTenNXB(s.MaNXB) }}</td>
              <td>{{ Number(s.DonGia).toLocaleString('vi-VN') }} đ</td>
              <td>
                <span class="badge" :class="s.SoQuyen > 0 ? 'bg-success' : 'bg-danger'">
                  {{ s.SoQuyen }} quyển
                </span>
              </td>
              <td class="text-center">
                <button class="btn btn-sm btn-warning me-2" @click="openModal(s)">
                  <i class="bi bi-pencil"></i>
                </button>
                <button class="btn btn-sm btn-danger" @click="deleteSach(s._id)">
                  <i class="bi bi-trash"></i>
                </button>
              </td>
            </tr>
            <tr v-if="filteredSach.length === 0">
              <td colspan="8" class="text-center text-muted py-3">Không tìm thấy sách phù hợp</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Modal Thêm / Sửa Sách -->
    <div class="modal fade" id="sachModal" tabindex="-1" ref="modalRef">
      <div class="modal-dialog modal-lg">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title fw-bold">{{ isEdit ? 'Cập nhật Sách' : 'Thêm Sách mới' }}</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
          </div>
          <form @submit.prevent="saveSach">
            <div class="modal-body row g-3">
              <div class="col-md-4">
                <label class="form-label">Mã Sách <span class="text-danger">*</span></label>
                <input v-model="form.MaSach" type="text" class="form-control" :disabled="isEdit" required placeholder="VD: S001" />
              </div>
              <div class="col-md-8">
                <label class="form-label">Tên Sách <span class="text-danger">*</span></label>
                <input v-model="form.TenSach" type="text" class="form-control" required placeholder="Nhập tên sách" />
              </div>
              <div class="col-md-6">
                <label class="form-label">Tác giả / Nguồn gốc <span class="text-danger">*</span></label>
                <input v-model="form.NguonGoc_TacGia" type="text" class="form-control" required placeholder="Nhập tên tác giả" />
              </div>
              <div class="col-md-6">
                <label class="form-label">Nhà xuất bản <span class="text-danger">*</span></label>
                <select v-model="form.MaNXB" class="form-select" required>
                  <option value="" disabled>-- Chọn Nhà xuất bản --</option>
                  <option v-for="nxb in listNXB" :key="nxb.MaNXB" :value="nxb.MaNXB">
                    {{ nxb.TenNXB }} ({{ nxb.MaNXB }})
                  </option>
                </select>
              </div>
              <div class="col-md-4">
                <label class="form-label">Đơn giá (VNĐ) <span class="text-danger">*</span></label>
                <input v-model.number="form.DonGia" type="number" min="0" class="form-control" required />
              </div>
              <div class="col-md-4">
                <label class="form-label">Số quyển <span class="text-danger">*</span></label>
                <input v-model.number="form.SoQuyen" type="number" min="0" class="form-control" required />
              </div>
              <div class="col-md-4">
                <label class="form-label">Năm xuất bản</label>
                <input v-model.number="form.NamXuatBan" type="number" class="form-control" placeholder="VD: 2024" />
              </div>
              <div class="col-12">
                <label class="form-label">Link Hình ảnh bìa sách (URL)</label>
                <input v-model="form.HinhAnh" type="text" class="form-control" placeholder="https://..." />
              </div>
            </div>
            <div class="modal-footer">
              <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Hủy</button>
              <button type="submit" class="btn btn-primary">Lưu Sách</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { Modal } from 'bootstrap';
import api from '../../services/api';

const listSach = ref([]);
const listNXB = ref([]);
const search = ref('');
const isEdit = ref(false);
const editId = ref(null);
const modalRef = ref(null);
let bsModal = null;

const form = ref({
  MaSach: '', TenSach: '', DonGia: 0, SoQuyen: 1,
  NamXuatBan: new Date().getFullYear(), MaNXB: '', NguonGoc_TacGia: '', HinhAnh: ''
});

const filteredSach = computed(() => {
  const kw = search.value.toLowerCase();
  return listSach.value.filter(s =>
    s.TenSach.toLowerCase().includes(kw) || s.MaSach.toLowerCase().includes(kw)
  );
});

const getTenNXB = (maNXB) => {
  const found = listNXB.value.find(n => n.MaNXB === maNXB);
  return found ? found.TenNXB : maNXB;
};

const fetchData = async () => {
  const [resSach, resNXB] = await Promise.all([api.get('/sach'), api.get('/nxb')]);
  listSach.value = resSach.data;
  listNXB.value = resNXB.data;
};

const openModal = (item = null) => {
  if (item) {
    isEdit.value = true;
    editId.value = item._id;
    form.value = { ...item };
  } else {
    isEdit.value = false;
    editId.value = null;
    form.value = {
      MaSach: '', TenSach: '', DonGia: 0, SoQuyen: 1,
      NamXuatBan: new Date().getFullYear(), MaNXB: '', NguonGoc_TacGia: '', HinhAnh: ''
    };
  }
  bsModal.show();
};

const saveSach = async () => {
  try {
    if (isEdit.value) {
      await api.put(`/sach/${editId.value}`, form.value);
    } else {
      await api.post('/sach', form.value);
    }
    bsModal.hide();
    fetchData();
  } catch (err) {
    alert(err.response?.data?.message || 'Lỗi lưu sách!');
  }
};

const deleteSach = async (id) => {
  if (!confirm('Bạn có chắc muốn xóa cuốn sách này?')) return;
  try {
    await api.delete(`/sach/${id}`);
    fetchData();
  } catch (err) {
    alert(err.response?.data?.message || 'Xóa thất bại!');
  }
};

onMounted(() => {
  bsModal = new Modal(modalRef.value);
  fetchData();
});
</script>