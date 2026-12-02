const express = require('express');
const router = express.Router();
const nxbController = require('../controllers/nxbController');
const { isAdmin } = require('../middlewares/authMiddleware');

router.get('/', nxbController.getAllNXB);
router.post('/', isAdmin, nxbController.createNXB);
router.put('/:id', isAdmin, nxbController.updateNXB);
router.delete('/:id', isAdmin, nxbController.deleteNXB);

module.exports = router;
