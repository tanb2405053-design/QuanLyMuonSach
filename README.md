# 📚 Hệ Thống Quản Lý Mượn Sách Trực Tuyến (MEVN Stack)

Ứng dụng web quản lý hoạt động mượn và trả sách thư viện được xây dựng theo kiến trúc **MEVN Stack** (MongoDB, Express.js, Vue.js 3, Node.js). Hệ thống hỗ trợ phân quyền rõ ràng giữa **Độc giả** và **Nhân viên quản trị (Thủ thư / Admin)** với quy trình duyệt mượn — trả sách khép kín.

---

## 🚀 Công nghệ sử dụng

- **Frontend:** Vue.js 3 (Composition API), Vite, Vue Router 4, Axios, Bootstrap 5, Bootstrap Icons.
- **Backend:** Node.js, Express.js, Mongoose ODM.
- **Database:** MongoDB.
- **Bảo mật & Xác thực:** JSON Web Token (JWT), mã hóa mật khẩu với `bcryptjs`, phân quyền Route Guard (Frontend) và Middleware (Backend).

---

## ✨ Chức năng chính

### 1. Phân hệ Độc giả (Client)

- Đăng ký tài khoản độc giả mới và đăng nhập bằng Số điện thoại.
- Xem danh mục sách, tìm kiếm nhanh theo tên sách hoặc tác giả, kiểm tra số lượng sách còn trong kho.
- Gửi yêu cầu đăng ký mượn sách trực tuyến.
- Theo dõi trạng thái phiếu mượn (_Chờ duyệt_, _Đang mượn_, _Đã trả_, _Từ chối_) và hủy yêu cầu khi đang chờ duyệt.
- Xem và cập nhật thông tin cá nhân.

### 2. Phân hệ Quản trị (Admin / Nhân viên)

- Đăng nhập bằng Mã số nhân viên (`MSNV`).
- **Quản lý Sách:** Thêm mới, chỉnh sửa, xóa sách, cập nhật đơn giá, số lượng tồn kho và ảnh bìa.
- **Quản lý Nhà xuất bản:** Thêm, sửa, xóa thông tin các nhà xuất bản.
- **Theo dõi Mượn / Trả sách:** Lọc phiếu theo trạng thái; duyệt yêu cầu mượn (tự động trừ số lượng sách trong kho), từ chối yêu cầu hoặc xác nhận trả sách (tự động hoàn lại số lượng vào kho).
- **Quản lý Độc giả:** Xem danh sách và quản lý tài khoản độc giả.

---

## 🗂️ Cấu trúc thư mục dự án

    QuanLyMuonSach/
    ├── backend/                  # Mã nguồn RESTful API (Node.js + Express)
    │   ├── config/               # Cấu hình kết nối MongoDB
    │   ├── controllers/          # Xử lý logic nghiệp vụ
    │   ├── middlewares/          # Xác thực JWT & kiểm tra quyền Admin
    │   ├── models/               # Định nghĩa Mongoose Schema (Sach, NhaXuatBan, DocGia, NhanVien, TheoDoiMuonSach)
    │   ├── routes/               # Định tuyến API
    │   └── server.js             # File khởi chạy server Backend
    ├── frontend/                 # Mã nguồn giao diện người dùng (Vue.js 3 + Vite)
    │   └── src/
    │       ├── layouts/          # Khung giao diện ClientLayout & AdminLayout
    │       ├── router/           # Cấu hình điều hướng & bảo vệ route
    │       ├── services/         # Cấu hình Axios interceptor gắn Token
    │       └── views/            # Các trang giao diện Độc giả và Quản trị
    ├── .gitignore
    └── README.md

---

## ⚙️ Hướng dẫn cài đặt và chạy dự án

### Yêu cầu môi trường

- [Node.js](https://nodejs.org/) (phiên bản v18 trở lên)
- [MongoDB](https://www.mongodb.com/) (MongoDB Community Server cục bộ hoặc MongoDB Atlas)

### Bước 1: Clone repository

    git clone https://github.com/tanb2405053-design/QuanLyMuonSach.git
    cd QuanLyMuonSach

### Bước 2: Cài đặt và khởi chạy Backend

    cd backend
    npm install

Tạo tệp `.env` bên trong thư mục `backend/` với nội dung mẫu sau:

    PORT=5000
    MONGO_URI=mongodb://127.0.0.1:27017/quanlymuonsach
    JWT_SECRET=chuoi_bi_mat_jwt_cua_ban

Khởi chạy server Backend:

    npm start

> Server Backend sẽ hoạt động tại địa chỉ: `http://localhost:5000`

### Bước 3: Cài đặt và khởi chạy Frontend

Mở một cửa sổ Terminal mới tại thư mục gốc `QuanLyMuonSach`:

    cd frontend
    npm install
    npm run dev

> Giao diện Website sẽ mở tại địa chỉ: `http://localhost:5173`

---

## 🔑 Tài khoản kiểm thử (Mẫu)

- **Tài khoản Nhân viên / Admin:**
  - **MSNV:** `NV001` _(cập nhật lại đúng mã nhân viên bạn đã tạo trong CSDL)_
  - **Mật khẩu:** `123456` _(cập nhật lại đúng mật khẩu của bạn)_
- **Tài khoản Độc giả:** Có thể đăng
