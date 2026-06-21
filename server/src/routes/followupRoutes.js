const express = require('express');
const router = express.Router();
const { getFollowups, createFollowup, updateFollowup } = require('../controllers/followupController');
const { protect } = require('../middlewares/authMiddleware');

router.route('/')
    .post(protect, createFollowup);

router.route('/:id')
    .put(protect, updateFollowup);

router.route('/lead/:leadId')
    .get(protect, getFollowups);

module.exports = router;
