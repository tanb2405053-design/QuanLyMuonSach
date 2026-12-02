const express = require('express');
const router = express.Router();
const sachController = require('../controllers/sachController');
const { isAdmin } = require('../middlewares/authMiddleware');

router.get('/', sachController.getAllSach);
router.get('/:id', sachController.getSachByID);
router.post('/', isAdmin, sachController.createSach);
router.put('/:id', isAdmin, sachController.updateSach);
router.delete('/:id', isAdmin, sachController.deleteSach);

module.exports = router;