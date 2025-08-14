const express = require('express');
const router = express.Router();
const { getMessages, createMessage } = require('../controllers/messageControllers');

router.get('/', getMessages);
router.post('/', createMessage);

module.exports = router;

