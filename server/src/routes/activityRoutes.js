const express = require('express');
const router = express.Router();
const { getActivities, getAnalytics } = require('../controllers/activityController');
const { protect, authorize } = require('../middlewares/authMiddleware');

router.get('/analytics', protect, authorize('Admin', 'Manager'), getAnalytics);
router.get('/', protect, authorize('Admin', 'Manager'), getActivities);

module.exports = router;
