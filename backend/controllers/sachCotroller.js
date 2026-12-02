const Sach = require('../models/Sach');
const NhaXuatBan = require('../models/NhaXuatBan');

exports.getAllSach = async (req, res) => {
  try {
    const { keyword } = req.query;
    let query = {};
    if (keyword) {
      query = {
        $or: [
          { TenSach: { $regex: keyword, $options: 'i' } },
          { NguonGoc_TacGia: { $regex: keyword, $options: 'i' } },
          { MaSach: {$regex: keyword, $options: 'i'} }
        ]
      };
    }
    const books = await Sach.find(query).sort({ createdAt: -1 });

    const nxbs = await NhaXuatBan.find();
    const nxbMap = {};
    nxbs.forEach(n => nxbMap[n.MaNXB] = n.TenNXB);

    const result = books.map(book => ({
      ...book._doc,
      TenNXB: nxbMap[book.MaNXB] || book.MaNXB
    }));

    res.json(result);
  } catch (error){
    res.status(500).json({ message: error.message });
  }
};

exports.getSachByID = async (req, res) => {
  try {
    const book = await Sach.findById(req.params.id);
    if (!book) return res.status(404).json({ message: 'Không tìm thấy sách!' });

    const nxb = await NhaXuatBan.findOne({ MaNXB: book.MaNXB });
    res.json({ ...book._doc, TenNXB: nxb ? nxb.TenNXB : book.MaNXB });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.createSach = async (req, res) => {
  try {
    const { MaSach } = req.body;
    const exists = await Sach.findOne({ MaSach });
    if (exists) return res.status(400).json({ message: 'Mã sách đã tồn tại!' });

    const newSach = new Sach(req.body);
    await newSach.save();
    res.status(201).json({ message: 'Thêm sách thành công!', data: newSach });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateSach = async (req, res) =>{
  try { 
    const update = await Sach.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ message: 'Cập nhật thành công!', data: update });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteSach = async (req, res) => {
  try {
    await Sach.findByIdAndDelete(req.params.id);
    res.json({ message: 'Đã xóa sách!' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
