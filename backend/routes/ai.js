/**
 * AI服务路由
 */

const express = require('express');
const router = express.Router();
const aiController = require('../controllers/aiController');

// AI问答
router.post('/chat', aiController.chat);

// AI塔罗解读
router.post('/tarot-interpret', aiController.tarotInterpret);

module.exports = router;
