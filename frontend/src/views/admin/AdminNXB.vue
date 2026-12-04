<template>
  <div>
    <div class="d-flex justify-content-between align-items-center mb-3">
      <h4 class="fw-bold text-primary mb-0">Quản lý Nhà xuất bản</h4>
      <button class="btn btn-primary" @click="openModal()">
        <i class="bi bi-plus-circle me-1"></i>Thêm NXB
      </button>
    </div>

    <!-- Bảng danh sách NXB -->
    <div class="card shadow-sm">
      <div class="card-body">
        <table class="table table-hover align-middle">
          <thead class="table-light">
            <tr>
              <th>Mã NXB</th>
              <th>Tên Nhà xuất bản</th>
              <th>Địa chỉ</th>
              <th class="text-center" style="width: 150px;">Thao tác</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="nxb in listNXB" :key="nxb._id">
              <td class="fw-bold">{{ nxb.MaNXB }}</td>
              <td>{{ nxb.TenNXB }}</td>
              <td>{{ nxb.DiaChi || '—' }}</td>
              <td class="text-center">
                <button class="btn btn-sm btn-warning me-2" @click="openModal(nxb)">
                  <i class="bi bi-pencil"></i>
                </button>
                <button class="btn btn-sm btn-danger" @click="deleteNXB(nxb._id)">
                  <i class="bi bi-trash"></i>
                </button>
              </td>
            </tr>
            <tr v-if="listNXB.length === 0">
              <td colspan="4" class="text-center text-muted py-3">Chưa có dữ liệu nhà xuất bản</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Modal Thêm / Sửa NXB -->
    <div class="modal fade" id="nxbModal" tabindex="-1" ref="modalRef">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title fw-bold">{{ isEdit ? 'Cập nhật Nhà xuất bản' : 'Thêm Nhà xuất bản' }}</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
          </div>
          <form @submit.prevent="saveNXB">
            <div class="modal-body">
              <div class="mb-3">
                <label class="form-label">Mã NXB <span class="text-danger">*</span></label>
                <input v-model="form.MaNXB" type="text" class="form-control" :disabled="isEdit" required placeholder="VD: NXB01" />
              </div>
              <div class="mb-3">
                <label class="form-label">Tên Nhà xuất bản <span class="text-danger">*</span></label>
                <input v-model="form.TenNXB" type="text" class="form-control" required placeholder="VD: NXB Kim Đồng" />
              </div>
              <div class="mb-3">
                <label class="form-label">Địa chỉ</label>
                <input v-model="form.DiaChi" type="text" class="form-control" placeholder="Nhập địa chỉ" />
              </div>
            </div>
            <div class="modal-footer">
              <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Hủy</button>
              <button type="submit" class="btn btn-primary">Lưu lại</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { Modal } from 'bootstrap';
import api from '../../services/api';

const listNXB = ref([]);
const isEdit = ref(false);
const editId = ref(null);
const form = ref({ MaNXB: '', TenNXB: '', DiaChi: '' });
const modalRef = ref(null);
let bsModal = null;

const fetchNXB = async () => {
  const res = await api.get('/nxb');
  listNXB.value = res.data;
};

const openModal = (item = null) => {
  if (item) {
    isEdit.value = true;
    editId.value = item._id;
    form.value = { MaNXB: item.MaNXB, TenNXB: item.TenNXB, DiaChi: item.DiaChi };
  } else {
    isEdit.value = false;
    editId.value = null;
    form.value = { MaNXB: '', TenNXB: '', DiaChi: '' };
  }
  bsModal.show();
};

const saveNXB = async () => {
  try {
    if (isEdit.value) {
      await api.put(`/nxb/${editId.value}`, form.value);
    } else {
      await api.post('/nxb', form.value);
    }
    bsModal.hide();
    fetchNXB();
  } catch (err) {
    alert(err.response?.data?.message || 'Có lỗi xảy ra!');
  }
};

const deleteNXB = async (id) => {
  if (!confirm('Bạn có chắc muốn xóa nhà xuất bản này?')) return;
  try {
    await api.delete(`/nxb/${id}`);
    fetchNXB();
  } catch (err) {
    alert(err.response?.data?.message || 'Xóa thất bại!');
  }
};

onMounted(() => {
  bsModal = new Modal(modalRef.value);
  fetchNXB();
});
</script>