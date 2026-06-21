const pool = require('../config/db');

// Helper to log activities
const logActivity = async (userId, action, entityType, entityId) => {
    try {
        await pool.query(
            'INSERT INTO activities (user_id, action, entity_type, entity_id) VALUES (?, ?, ?, ?)',
            [userId, action, entityType, entityId]
        );
    } catch (error) {
        console.error('Activity logging failed:', error);
    }
};

// @desc    Get leads
// @route   GET /api/leads
// @access  Private
const getLeads = async (req, res) => {
    try {
        let query = `
            SELECT l.*, 
                   u1.name as assigned_to_name, 
                   u2.name as created_by_name 
            FROM leads l
            LEFT JOIN users u1 ON l.assigned_to = u1.id
            LEFT JOIN users u2 ON l.created_by = u2.id
        `;
        let params = [];

        // Clients only see leads associated with their email, or we could add a specific client_id field. 
        // For now, let's assume Clients only see leads assigned to them.
        if (req.user.role === 'Clients') {
            query += ' WHERE l.assigned_to = ?';
            params.push(req.user.id);
        } else if (req.user.role === 'Sales Agent' || req.user.role === 'Sales Intern') {
            // Agents see all leads, or just their assigned leads. Let's say Agents see all, but can only edit theirs.
            // Actually, let's allow them to see all leads for the dashboard.
        }

        query += ' ORDER BY l.created_at DESC';

        const [rows] = await pool.query(query, params);
        res.json(rows);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Create lead
// @route   POST /api/leads
// @access  Private
const createLead = async (req, res) => {
    const { title, description, name, email, phone, assigned_to } = req.body;

    if (!title || !name) {
        return res.status(400).json({ message: 'Title and Name are required' });
    }

    try {
        const [result] = await pool.query(
            'INSERT INTO leads (title, description, name, email, phone, assigned_to, created_by) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [title, description, name, email, phone, assigned_to || null, req.user.id]
        );

        await logActivity(req.user.id, 'Created Lead', 'Lead', result.insertId);

        res.status(201).json({ id: result.insertId, title, name, status: 'New' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Update lead
// @route   PUT /api/leads/:id
// @access  Private
const updateLead = async (req, res) => {
    const { id } = req.params;
    const { title, description, name, email, phone, status, assigned_to } = req.body;

    try {
        const [existing] = await pool.query('SELECT * FROM leads WHERE id = ?', [id]);
        if (existing.length === 0) {
            return res.status(404).json({ message: 'Lead not found' });
        }

        await pool.query(
            'UPDATE leads SET title=?, description=?, name=?, email=?, phone=?, status=?, assigned_to=? WHERE id=?',
            [
                title || existing[0].title,
                description || existing[0].description,
                name || existing[0].name,
                email || existing[0].email,
                phone || existing[0].phone,
                status || existing[0].status,
                assigned_to !== undefined ? assigned_to : existing[0].assigned_to,
                id
            ]
        );

        await logActivity(req.user.id, `Updated Lead Status to ${status || existing[0].status}`, 'Lead', id);

        res.json({ message: 'Lead updated successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Delete lead
// @route   DELETE /api/leads/:id
// @access  Private/Admin
const deleteLead = async (req, res) => {
    const { id } = req.params;

    try {
        await pool.query('DELETE FROM leads WHERE id = ?', [id]);
        await logActivity(req.user.id, 'Deleted Lead', 'Lead', id);
        res.json({ message: 'Lead deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

module.exports = {
    getLeads,
    createLead,
    updateLead,
    deleteLead
};
