const mongoose = require('mongoose');

const SachSchema = new mongoose.Schema({
  MaSach: { type: String, required: true, unique: true },
  TenSach: { type: String, required: true },
  DonGia: { type: Number, required: true, min: 0 },
  SoQuyen: { type: Number, required: true, min: 0 },
  NamXuatBan: { type: Number, required: true },
  MaNXB: { type: String, required: true, },
  NguonGoc_TacGia: { type: String, required: true },
  HinhAnh: { type: String, default:'https://placehold.co/200x300?text=Book+Cover' }
}, {timestamps: true });

module.exports = mongoose.model('Sach', SachSchema);