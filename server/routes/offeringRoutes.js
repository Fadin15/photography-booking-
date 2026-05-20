const express = require('express');
const router = express.Router();
const { createOffering, getOfferings, getMyOfferings, updateOffering, deleteOffering } = require('../controllers/offeringController');
const { verifyToken, verifyRole } = require('../middleware/authMiddleware');

// Public route
router.get('/', getOfferings);

// Photographer routes
router.post('/', verifyToken, verifyRole(['photographer']), createOffering);
router.get('/my', verifyToken, verifyRole(['photographer']), getMyOfferings);
router.put('/:id', verifyToken, verifyRole(['photographer']), updateOffering);
router.delete('/:id', verifyToken, verifyRole(['photographer']), deleteOffering);

module.exports = router;
