/**
 * 黄历路由
 * 提供每日黄历、择吉查询等功能
 */

const express = require('express');
const router = express.Router();
const huangliController = require('../controllers/huangliController');

/**
 * 获取今日黄历
 * GET /api/huangli/today
 */
router.get('/today', huangliController.getToday);

/**
 * 获取指定日期黄历
 * GET /api/huangli?date=2026-04-22
 */
router.get('/', huangliController.getByDate);

/**
 * 择吉查询
 * POST /api/huangli/zeji
 * Body: { type: '嫁娶'|'开业'|'出行'|..., startDate, endDate }
 */
router.post('/zeji', huangliController.zejiQuery);

/**
 * 获取24节气
 * GET /api/huangli/jieqi?year=2026
 */
router.get('/jieqi', huangliController.getJieqi);

module.exports = router;
