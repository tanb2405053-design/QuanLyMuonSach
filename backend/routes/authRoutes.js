const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

router.post('/docgia/register', authController.registerDocGia);
router.post('/docgia/login', authController.loginDocGia);
router.post('/nhanvien/register', authController.registerNhanVien);
router.post('/nhanvien/login', authController.loginNhanVien);

module.exports = router;