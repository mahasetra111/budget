const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const revenueController = require('../controllers/revenueController');

router.use(authMiddleware);
router.post('/', revenueController.addRevenue);
router.get('/', revenueController.getRevenues);
router.delete('/:id', revenueController.deleteRevenue);

module.exports = router;