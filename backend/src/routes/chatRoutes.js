const express = require('express');
const router = express.Router();
const chatController = require('../controllers/chatController');

router.post('/message', chatController.handleMessage);
router.get('/session/:sessionId', chatController.getSession);
router.post('/escalate', chatController.escalate);

module.exports = router;
