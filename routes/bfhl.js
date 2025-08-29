const express = require('express');
const router = express.Router();
const { processData } = require('../controllers/bfhlController');

// GET route for testing
router.get('/bfhl', (req, res) => {
    res.status(200).json({
        operation_code: 1,
        message: 'API is working! Use POST method to process data.'
    });
});

// POST route for main functionality
router.post('/bfhl', processData);

module.exports = router;
