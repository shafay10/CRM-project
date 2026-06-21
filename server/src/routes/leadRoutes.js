const express = require('express');
const router = express.Router();
const { getLeads, createLead, updateLead, deleteLead } = require('../controllers/leadController');
const { protect, authorize } = require('../middlewares/authMiddleware');

router.route('/')
    .get(protect, getLeads)
    .post(protect, createLead);

router.route('/:id')
    .put(protect, updateLead)
    .delete(protect, authorize('Admin'), deleteLead);

module.exports = router;
