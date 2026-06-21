const pool = require('../config/db');

// @desc    Get followups for a lead
// @route   GET /api/followups/lead/:leadId
// @access  Private
const getFollowups = async (req, res) => {
    try {
        const [rows] = await pool.query(`
            SELECT f.*, u.name as user_name 
            FROM followups f
            LEFT JOIN users u ON f.user_id = u.id
            WHERE f.lead_id = ?
            ORDER BY f.scheduled_at DESC
        `, [req.params.leadId]);
        res.json(rows);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Create a followup
// @route   POST /api/followups
// @access  Private
const createFollowup = async (req, res) => {
    const { lead_id, type, scheduled_at, notes } = req.body;

    try {
        const [result] = await pool.query(
            'INSERT INTO followups (lead_id, user_id, type, scheduled_at, notes) VALUES (?, ?, ?, ?, ?)',
            [lead_id, req.user.id, type, scheduled_at, notes]
        );

        await pool.query(
            'INSERT INTO activities (user_id, action, entity_type, entity_id) VALUES (?, ?, ?, ?)',
            [req.user.id, 'Scheduled Followup', 'Followup', result.insertId]
        );

        res.status(201).json({ id: result.insertId, message: 'Follow-up created' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Update followup status
// @route   PUT /api/followups/:id
// @access  Private
const updateFollowup = async (req, res) => {
    const { status } = req.body;
    try {
        await pool.query('UPDATE followups SET status = ? WHERE id = ?', [status, req.params.id]);
        res.json({ message: 'Followup updated' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

module.exports = {
    getFollowups,
    createFollowup,
    updateFollowup
};
