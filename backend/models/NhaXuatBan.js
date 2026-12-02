const mongoose = require('mongoose');

const NhaXuatBanSchema = new mongoose.Schema({
  MaNXB: { type: String, required: true, unique: true },
  TenNXB: { type: String, required: true },
  DiaChi: { type: String, requred: true } 
}, {timeseries: true});

module.exports = mongoose.model('NhaXuatBan',NhaXuatBanSchema);