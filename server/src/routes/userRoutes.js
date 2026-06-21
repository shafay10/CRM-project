const express = require('express');
const router = express.Router();
const { getUsers, registerUser, updateUserRole } = require('../controllers/userController');
const { protect, authorize } = require('../middlewares/authMiddleware');

router.route('/')
    .get(protect, authorize('Admin', 'Manager'), getUsers)
    .post(protect, authorize('Admin'), registerUser);

router.put('/:id/role', protect, authorize('Admin'), updateUserRole);

module.exports = router;
