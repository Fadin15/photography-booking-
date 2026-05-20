const pool = require('./db');
const bcrypt = require('bcrypt');
require('dotenv').config();

const seedAdmin = async () => {
    const username = 'admin';
    const email = 'admin@example.com';
    const password = 'adminpassword';
    const role = 'admin';

    try {
        // Check if admin exists
        const userCheck = await pool.query('SELECT * FROM users WHERE role = $1', [role]);
        if (userCheck.rows.length > 0) {
            console.log('Admin already exists');
            return;
        }

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const passwordHash = await bcrypt.hash(password, salt);

        // Insert admin
        const newUser = await pool.query(
            'INSERT INTO users (username, email, password_hash, role) VALUES ($1, $2, $3, $4) RETURNING id, username, email, role',
            [username, email, passwordHash, role]
        );

        // Create profile entry
        await pool.query('INSERT INTO profiles (user_id) VALUES ($1)', [newUser.rows[0].id]);

        console.log('Admin user created:', newUser.rows[0]);
    } catch (err) {
        console.error('Error seeding admin:', err);
    } finally {
        pool.end();
    }
};

seedAdmin();
