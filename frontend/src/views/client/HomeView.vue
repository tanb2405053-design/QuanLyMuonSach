<template>
  <div>
    <!-- Banner & Ô tìm kiếm -->
    <div class="bg-white p-4 rounded shadow-sm mb-4">
      <div class="row align-items-center g-3">
        <div class="col-md-6">
          <h4 class="fw-bold text-primary mb-1">Khám phá Kho Sách Thư Viện</h4>
          <p class="text-muted mb-0 small">Tìm kiếm và đăng ký mượn sách trực tuyến nhanh chóng</p>
        </div>
        <div class="col-md-6">
          <div class="input-group">
            <span class="input-group-text bg-white"><i class="bi bi-search"></i></span>
            <input v-model="search" type="text" class="form-control" placeholder="Nhập tên sách hoặc tên tác giả..." />
          </div>
        </div>
      </div>
    </div>

    <!-- Lưới danh sách Sách -->
    <div class="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4">
      <div class="col" v-for="s in filteredSach" :key="s._id">
        <div class="card h-100 shadow-sm border-0">
          <img
            :src="s.HinhAnh || 'https://dummyimage.com/300x400/dee2e6/6c757d.png&text=Book'"
            @error="$event.target.src = 'https://dummyimage.com/300x400/dee2e6/6c757d.png&text=Book'"
            class="card-img-top"
            alt="book cover"
            style="height: 240px; object-fit: cover;"
          />
          <div class="card-body d-flex flex-column">
            <h6 class="card-title fw-bold text-dark mb-1">{{ s.TenSach }}</h6>
            <p class="card-text text-muted small mb-2">
              <i class="bi bi-person me-1"></i>{{ s.NguonGoc_TacGia }}
            </p>
            <div class="small text-secondary mb-3">
              <div>NXB: {{ getTenNXB(s.MaNXB) }}</div>
              <div>Năm XB: {{ s.NamXuatBan || '—' }}</div>
              <div>Đơn giá: <strong>{{ Number(s.DonGia).toLocaleString('vi-VN') }} đ</strong></div>
            </div>

            <div class="mt-auto d-flex justify-content-between align-items-center pt-2 border-top">
              <span class="badge" :class="s.SoQuyen > 0 ? 'bg-success' : 'bg-danger'">
                {{ s.SoQuyen > 0 ? `Còn ${s.SoQuyen} quyển` : 'Hết sách' }}
              </span>
              <button
                class="btn btn-sm btn-primary"
                :disabled="s.SoQuyen <= 0"
                @click="dangKyMuon(s)"
              >
                <i class="bi bi-journal-plus me-1"></i>Mượn sách
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div v-if="filteredSach.length === 0" class="text-center text-muted py-5">
      Không tìm thấy cuốn sách nào phù hợp với từ khóa "{{ search }}".
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import api from '../../services/api';

const router = useRouter();
const listSach = ref([]);
const listNXB = ref([]);
const search = ref('');

const filteredSach = computed(() => {
  const kw = search.value.toLowerCase();
  return listSach.value.filter(s =>
    s.TenSach.toLowerCase().includes(kw) ||
    s.NguonGoc_TacGia.toLowerCase().includes(kw)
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

const dangKyMuon = async (sach) => {
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');

  if (!token || role !== 'docgia') {
    if (confirm('Bạn cần đăng nhập bằng tài khoản Độc giả để mượn sách. Chuyển đến trang đăng nhập?')) {
      router.push('/login');
    }
    return;
  }

  if (!confirm(`Xác nhận gửi yêu cầu mượn cuốn "${sach.TenSach}"?`)) return;

  try {
    const res = await api.post('/muonsach', { MaSach: sach.MaSach });
    alert(res.data.message);
    router.push('/lich-su-muon');
  } catch (err) {
    alert(err.response?.data?.message || 'Đăng ký mượn thất bại!');
  }
};

onMounted(fetchData);
</script>