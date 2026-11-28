const express = require('express');
const { guideIssue } = require('../controllers/aiController');

const router = express.Router();

router.post('/guide', guideIssue);

module.exports = router;