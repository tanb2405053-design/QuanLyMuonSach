const TheoDoiMuonSach = require('../models/TheoDoiMuonSach');
const Sach = require('../models/Sach');
const DocGia = require('../models/DocGia');
const NhanVien = require('../models/NhanVien');

exports.dangKyMuonSach = async (req, res) => {
  try {
    const { MaSach, NgayMuon } = req.body;
    const MaDocGia = req.user.maSo;

    const sach = await Sach.findOne({ MaSach });
    if (!sach) {
      return res.status(404).json({ message: 'Không tìm thấy sách' });
    }

    if (sach.SoQuyen <= 0) {
      return res.status(400).json({ message: 'Sách này hiện đã hết trong kho!' });
    }

    const dangMuon = await TheoDoiMuonSach.findOne({
      MaDocGia,
      MaSach,
      TrangThai: { $in: ['Chờ duyệt', 'Đang mượn'] }
    });
    if (dangMuon) {
      return res.status(400).json({ message: 'Bạn đang mượn hoặc đang chờ duyệt cuốn sách này rồi!' })
    }

    const phieuMoi = new TheoDoiMuonSach({
      MaDocGia,
      MaSach,
      NgayMuon: NgayMuon || new Date(),
      TrangThai: 'Chờ duyệt'
    });

    await phieuMoi.save();
    res.status(201).json({ message: 'Đăng ký mượn sách thành công! Vui lòng chờ thủ thư duyệt.', data: phieuMoi })
  } catch (error){
    res.status(500).json({ message: 'Lỗi server: ' + error.message });
  }
};

exports.getLichSuMuonCaNhan = async (req, res) => {
  try {
    const MaDocGia = req.user.maSo;
    const list = await TheoDoiMuonSach.find({ MaDocGia }).sort({ createdAt: -1 });

    const saches = await Sach.find();
    const sachMap = {};
    saches.forEach(s => { sachMap[s.MaSach] = s; });

    const result = list.map(item => ({
      ...item._doc,
      TenSach: sachMap[item.MaSach]?.TenSach || item.MaSach,
      HinhAnh: sachMap[item.MaSach]?.HinhAnh || ''
    }));

    res.json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAllMuonSach = async (req, res) => {
  try {
    const list = await TheoDoiMuonSach.find().sort({ createdAt: -1 });

    const [saches, docGias, nhanViens] = await Promise.all([
      Sach.find(),
      DocGia.find(),
      NhanVien.find()
    ]);

    const sachMap = {};
    saches.forEach(s => { sachMap[s.MaSach] = s.TenSach });

    const dgMap = {};
    docGias.forEach(dg => { dgMap[dg.MaDocGia] = `${dg.HoLot} ${dg.Ten}`; });
    
    const nvMap = {};
    nhanViens.forEach(nv => { nvMap[nv.MSNV] = nv.HoTenNV });

    const result = list.map(item => ({
      ...item._doc,
      TenSach: sachMap[item.MaSach] || item.MaSach,
      TenDocGia: dgMap[item.MaDocGia] || item.MaDocGia,
      TenNhanVien: item.MSNV ? (nvMap[item.MSNV] || item.MSNV) : 'Chưa duyệt' }));

    res.json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.duyetMuonSach = async (req, res) => {
  try {
    const phieu = await TheoDoiMuonSach.findById(req.params.id);
    if (!phieu) return res.status(404).json({ message: 'Không tìm thấy phiếu mượn!' });
    if (phieu.TrangThai !== 'Chờ duyệt') {
      return res.status(400).json({ message: 'Phiếu này đã được xử lý trước đó!' });
    }

    phieu.TrangThai = 'Đang mượn';
    phieu.MSNV = req.user.maSo;
    phieu.NgayMuon = new Date();
    await phieu.save();

    const sach = await Sach.findOne({ MaSach: phieu.MaSach });
    if (!sach || sach.SoQuyen <= 0) {
      return res.status(400).json({ message: 'Sách trong kho đã hết, không thể duyệt!' });
    }
    sach.SoQuyen -= 1;
    await sach.save();

    res.json({ message: 'Đã duyệt cho mượn sách!', data: phieu });
  } catch (error) {
    res.status(500).json({ message: error.message});
  }
};

exports.xacNhanTraSach = async (req, res) => {
  try {
    const phieu = await TheoDoiMuonSach.findById(req.params.id);
    if (!phieu) return res.status(404).json({ message: 'Không tìm thấy phiếu mượn!' });
    if (phieu.TrangThai !== 'Đang mượn') {
      return res.status(400).json({ message: 'Chỉ có thể xách nhận trả cho sách đang mượn!' });
    }

    phieu.TrangThai = 'Đã trả';
    phieu.NgayTra = new Date();
    await phieu.save();

    await Sach.findOneAndUpdate(
      { MaSach: phieu.MaSach},
      { $inc: {SoQuyen: 1}}
    );

    res.json({ message: 'Xác nhận trả sách thành công!', data: phieu });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.tuChoiMuonSach = async (req, res) => {
  try {
    const phieu = await TheoDoiMuonSach.findById(req.params.id);
    if (!phieu) return res.status(404).json({ message: 'Không tìm thấy phiếu mượn!' });
    if (phieu.TrangThai !== 'Chờ duyệt') {
      return res.status(400).json({ message: 'Không thể hủy phiếu đã đặt!' });
    }

    phieu.TrangThai = 'Từ chối';
    if (req.user.role === 'nhanvien') {
      phieu.MSNV = req.user.maSo;
    }
    await phieu.save();

    res.json({ message: 'Đã hủy/từ chối yêu cầu mượn sách!', data: phieu });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};