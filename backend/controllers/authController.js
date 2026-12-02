const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const DocGia = require('../models/DocGia');
const NhanVien = require('../models/NhanVien');
const { json } = require('express');

exports.registerDocGia = async (req, res) => {
  try {
    const { MaDocGia, HoLot, Ten, NgaySinh, Phai, DiaChi, DienThoai, Password } = req.body;

    const existingUser = await DocGia.findOne({ $or: [{ DienThoai }, { MaDocGia }]});
    if (existingUser) {
      return res.status(400).json({ message: 'Mã đọc giả hoặc số điện thoại đã tồn tại!' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(Password, salt);

    const newDocGia = new DocGia({
      MaDocGia: MaDocGia || 'DG' + Date.now().toString().slice(-5),
      HoLot, Ten, NgaySinh, Phai, DiaChi, DienThoai,
      Password: hashedPassword
    });

    await newDocGia.save();
    res.status(201).json({ message: 'Đăng ký tài khoản đọc giả thành công!' });
  } catch (error) {
    res.status(500).json({ message: 'Lỗi server' + error.message  });
  }
};

exports.loginDocGia = async (req, res) => {
  try {
    const { DienThoai, Password } = req.body;
    const docGia = await DocGia.findOne({ DienThoai });
    if (!docGia) {
      return res.status(404).json({ message: 'Số điện thoại không tồn tại' });
    }

    const isMatch = await bcrypt.compare(Password, docGia.Password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Mật khẩu không chính xác!' });
    }

    const token = jwt.sign(
      { id: docGia._id, maSo: docGia.MaDocGia, role: 'docgia' },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    const { Password: _, ...userInfo } = docGia._doc;
    res.json({ message: 'Đăng nhập thành công!', token, user: userInfo });
  } catch (error) {
    res.status(500).json({ message: 'Lỗi server' + error.message });
  };
}

exports.registerNhanVien = async (req, res) => {
    try {
      const { MSNV, HoTenNV, Password, ChucVu, DiaChi, SoDienThoai } = req.body;
      const existingNV = await NhanVien.findOne({ MSNV });
      if (existingNV) {
        return res.status(400).json({ message: 'Mã số nhân viên đã tồn tại!'});
      }

      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(Password, salt);

      const newNV = new NhanVien({
        MSNV, HoTenNV, Password: hashedPassword, ChucVu, DiaChi, SoDienThoai
      });

      await newNV.save();
      res.status(201).json({ message: 'Tạo tài khoản nhân viên thành công!' });
    } catch (error) {
      res.status(500).json({ message: 'Lỗi server: ' + error.message });
    }
};

exports.loginNhanVien = async (req, res) => {
  try {
    const { MSNV, Password } = req.body;
    const nhanVien = await NhanVien.findOne({ MSNV });
    if (!nhanVien) {
      return res.status(404).json({ message: 'Mã số nhân viên không tồn tại!' });
    }

    const isMatch = await bcrypt.compare(Password, nhanVien.Password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Mật khẩu không chính xác!' });
    }

    const token = jwt.sign(
      { id:nhanVien._id, maSo: nhanVien.MSNV, role: 'nhanvien' },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    const { Password: _, ...nvInfo } = nhanVien._doc;
    res.json({ message: 'Đăng nhập Admin thành công!', token, user: nvInfo });
  } catch (error) {
    res.status(500).json({ message: 'Lỗi server: ' +error.message });
  }
};
  