const NhaXuatBan = require('../models/NhaXuatBan');

exports.getAllNXB = async (req, res) => {
  try {
    const list = await NhaXuatBan.find().sort({ createdAt: -1 });
    res.json(list);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.createNXB = async (req, res) => {
  try {
    const { MaNXB, TenNXB, DiaChi } = req.body;
    const exist = await NhaXuatBan.findOne({ MaNXB });
    if (exist) return res.status(400).json({ message: 'Mã NXB đã tồn tại!' });

    const nxb = new NhaXuatBan({ MaNXB, TenNXB, DiaChi });
    await nxb.save();
    res.status(201).json({ message: 'Thêm NXB thành công!', data: nxb });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateNXB = async (req, res) => {
  try {
    const updated = await NhaXuatBan.findByIdAndUpdate(res.params.id, req.body, {new: true});
    res.json({ message: 'Cập nhật NXB thành công!', data: updated });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

exports.deleteNXB = async (req, res) => {
  try {
    await NhaXuatBan.findByIdAndDelete(req.params.id);
    res.json({ message: 'Đã xóa Nhà xuất bản!' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};