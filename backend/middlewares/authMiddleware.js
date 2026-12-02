const jwt = require('jsonwebtoken');

const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || ! authHeader.startsWith('Bearer')) {
    return res.status(401).json({ message: 'Bạn chưa đăng nhập (Thiếu Token)!' });
  };

  const token = authHeader.slipt(' ')[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(403).json({ message: 'Token không hợp lệ hoặc đã hết hạn!' });
  };
};

const isAdmin = (req, res, nesxt) => {
  verifyToken(req, res, () => {
    if (req.user.role === 'nhanvien') {
      next();
    } else {
     return res.status(403).json({ message: 'Chức năng này chỉnh dành cho Quản trị viên' });
    }
  });
};

module.exports = { verifyToken, isAdmin };