const express = require('express');
const router = express.Router();
const { createRequest, getRequests, updateRequestStatus } = require('../controllers/requestController');
const { verifyToken } = require('../middleware/authMiddleware');

router.post('/', verifyToken, createRequest);
router.get('/', verifyToken, getRequests);
router.patch('/:requestId/status', verifyToken, updateRequestStatus);

module.exports = router;