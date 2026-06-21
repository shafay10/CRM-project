const pool = require('../config/db');

// @desc    Get all activities (or filtered)
// @route   GET /api/activities
// @access  Private/Admin
const getActivities = async (req, res) => {
    try {
        const query = `
            SELECT a.*, u.name as user_name, u.role as user_role, u.profile_image 
            FROM activities a
            JOIN users u ON a.user_id = u.id
            ORDER BY a.created_at DESC
            LIMIT 100
        `;
        const [rows] = await pool.query(query);
        res.json(rows);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Get leads analytics (generated this month by role/person)
// @route   GET /api/activities/analytics
// @access  Private/Admin
const getAnalytics = async (req, res) => {
    try {
        const query = `
            SELECT u.name, u.role, u.profile_image, COUNT(l.id) as leads_generated
            FROM users u
            LEFT JOIN leads l ON u.id = l.created_by 
               AND MONTH(l.created_at) = MONTH(CURRENT_DATE())
               AND YEAR(l.created_at) = YEAR(CURRENT_DATE())
            GROUP BY u.id
            HAVING leads_generated > 0
            ORDER BY leads_generated DESC
        `;
        const [rows] = await pool.query(query);
        res.json(rows);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

module.exports = {
    getActivities,
    getAnalytics
};
