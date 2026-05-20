const pool = require('../db');

// Get all users (Admin only)
const getAllUsers = async (req, res) => {
    try {
        const users = await pool.query('SELECT id, username, email, role, created_at FROM users');
        res.json(users.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Server error' });
    }
};

// Delete user (Admin only)
const deleteUser = async (req, res) => {
    const { id } = req.params;

    try {
        await pool.query('DELETE FROM users WHERE id = $1', [id]);
        res.json({ message: 'User deleted' });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Server error' });
    }
};

module.exports = { getAllUsers, deleteUser };
