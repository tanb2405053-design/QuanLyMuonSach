const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { verifyToken, isAdmin } = require('../middlewares/authMiddleware');

router.put('/docgia/profile', verifyToken, userController.updateProfileDocGia);

router.get('/docgia', isAdmin, userController.getAllDocGia);
router.delete('/docgia/:id', isAdmin, userController.deleteDocGia);
router.get('/nhanvien', isAdmin, userController.getAllNhanVien);

module.exports = router;