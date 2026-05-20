const pool = require('../db');

// Create a new offering
const createOffering = async (req, res) => {
    const { title, description, price, image_url } = req.body;
    const photographer_id = req.user.id;

    try {
        const newOffering = await pool.query(
            'INSERT INTO photography_offerings (photographer_id, title, description, price, image_url) VALUES ($1, $2, $3, $4, $5) RETURNING *',
            [photographer_id, title, description, price, image_url]
        );
        res.status(201).json(newOffering.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Server error' });
    }
};

// Get all offerings (Public)
const getOfferings = async (req, res) => {
    try {
        const offerings = await pool.query(`
      SELECT o.*, u.username as photographer_name 
      FROM photography_offerings o 
      JOIN users u ON o.photographer_id = u.id
    `);
        res.json(offerings.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Server error' });
    }
};

// Get offerings for the logged-in photographer
const getMyOfferings = async (req, res) => {
    const photographer_id = req.user.id;
    try {
        const offerings = await pool.query('SELECT * FROM photography_offerings WHERE photographer_id = $1', [photographer_id]);
        res.json(offerings.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Server error' });
    }
};

// Update an offering
const updateOffering = async (req, res) => {
    const { id } = req.params;
    const { title, description, price, image_url } = req.body;
    const photographer_id = req.user.id;

    try {
        const checkOwner = await pool.query('SELECT * FROM photography_offerings WHERE id = $1 AND photographer_id = $2', [id, photographer_id]);

        if (checkOwner.rows.length === 0) {
            return res.status(403).json({ error: 'Not authorized to update this offering' });
        }

        const updatedOffering = await pool.query(
            'UPDATE photography_offerings SET title = $1, description = $2, price = $3, image_url = $4 WHERE id = $5 RETURNING *',
            [title, description, price, image_url, id]
        );

        res.json(updatedOffering.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Server error' });
    }
};

// Delete an offering
const deleteOffering = async (req, res) => {
    const { id } = req.params;
    const photographer_id = req.user.id;

    try {
        const checkOwner = await pool.query('SELECT * FROM photography_offerings WHERE id = $1 AND photographer_id = $2', [id, photographer_id]);

        if (checkOwner.rows.length === 0) {
            return res.status(403).json({ error: 'Not authorized to delete this offering' });
        }

        await pool.query('DELETE FROM photography_offerings WHERE id = $1', [id]);
        res.json({ message: 'Offering deleted' });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Server error' });
    }
};

module.exports = { createOffering, getOfferings, getMyOfferings, updateOffering, deleteOffering };
