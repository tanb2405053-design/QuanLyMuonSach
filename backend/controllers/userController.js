const DocGia = require('../models/DocGia');
const NhanVien = require('../models/NhanVien');

exports.getAllDocGia = async (req, res) => {
  try {
    const list = await DocGia.find().select('-Password').sort({ createdAt: -1});
    res.json(list);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteDocGia = async (req, res) => {
  try {
    await DocGia.findByIdAndDelete(req.params.id);
    res.json({ message: 'Đã xóa đọc giả!' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateProfileDocGia = async (req, res) => {
  try {
    const { HoLot, Ten, NgaySinh, Phai, DiaChi} = req.body;
    const updated = await DocGia.findByIdAndUpdate(
      req.user.id,
      { HoLot, Ten, NgaySinh, Phai, DiaChi },
      { new: true }
    ).select('-Password');

    res.json({ message: 'Cập nhật thông tin thành công!', user: updated });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAllNhanVien = async (req, res) => {
  try {
    const list = await NhanVien.find().select('-Password').sort({ createdAt: -1 });
    res.json(list);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};