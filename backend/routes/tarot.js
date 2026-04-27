/**
 * 塔罗路由
 * 提供塔罗占卜功能
 */

const express = require('express');
const router = express.Router();
const tarotController = require('../controllers/tarotController');

/**
 * 获取塔罗牌库
 * GET /api/tarot/cards
 */
router.get('/cards', tarotController.getCards);

/**
 * 每日一牌
 * GET /api/tarot/daily
 */
router.get('/daily', tarotController.getDaily);

/**
 * 三牌阵占卜
 * POST /api/tarot/three-cards
 * Body: { question }
 */
router.post('/three-cards', tarotController.threeCards);

/**
 * 自定义牌阵占卜
 * POST /api/tarot/spread
 * Body: { spreadType, question, cardCount }
 */
router.post('/spread', tarotController.customSpread);

/**
 * 获取AI解读
 * POST /api/tarot/interpret
 * Body: { cards, question, spreadType }
 */
router.post('/interpret', tarotController.interpret);

module.exports = router;
