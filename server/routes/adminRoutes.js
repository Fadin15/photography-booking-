const express = require('express');
const router = express.Router();
const { getAllUsers, deleteUser } = require('../controllers/adminController');
const { verifyToken, verifyRole } = require('../middleware/authMiddleware');

// Get all users
router.get('/users', verifyToken, verifyRole(['admin']), getAllUsers);

// Delete user
router.delete('/users/:id', verifyToken, verifyRole(['admin']), deleteUser);

module.exports = router;
