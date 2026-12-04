const express = require('express');
const router = express.Router();
const muonSachController = require('../controllers/muonSachController');
const { verifyToken, isAdmin } = require('../middlewares/authMiddleware');

router.post('/', verifyToken, muonSachController.dangKyMuonSach);
router.get('/ca-nhan', verifyToken, muonSachController.getLichSuMuonCaNhan);
router.put('/huy/:id', verifyToken, muonSachController.tuChoiMuonSach);

router.get('/', isAdmin, muonSachController.getAllMuonSach);
router.put('/duyet/:id', isAdmin, muonSachController.duyetMuonSach);
router.put('/tra/:id', isAdmin, muonSachController.xacNhanTraSach);
router.put('/tuchoi/:id', isAdmin, muonSachController.tuChoiMuonSach);

module.exports = router;