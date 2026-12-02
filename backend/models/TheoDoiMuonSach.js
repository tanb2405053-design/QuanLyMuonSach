const mongoose = require('mongoose');

const TheoDoiMuonSachShema = new mongoose.Schema({
  MaDocGia: { type: String, required: true },
  MaSach: { type: String, required: true },
  NgayMuon: { type: Date, default: Date.now},
  NgayTra: { type: Date, default: null },
  TrangThai: {
    type: String,
    enum: ['Chờ duyệt', 'Đang mượn', 'Đã trả', 'Từ chối'],
    default: 'Chờ duyệt'
  },
  MSNV: { type: String, default: null }
}, { timestamps: true });

module.exports = mongoose.model('TheoDoiMuonSach', TheoDoiMuonSachShema);