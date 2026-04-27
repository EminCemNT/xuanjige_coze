/**
 * 星座运势路由
 */

const express = require('express');
const router = express.Router();
const horoscopeController = require('../controllers/horoscopeController');

// 获取星座列表
router.get('/list', horoscopeController.getList);

// 获取今日运势
router.get('/daily/:constellation', horoscopeController.getDaily);

// 获取本周运势
router.get('/weekly/:constellation', horoscopeController.getWeekly);

// 获取本月运势
router.get('/monthly/:constellation', horoscopeController.getMonthly);

// 获取星座配对
router.get('/match/:sign1/:sign2', horoscopeController.getMatch);

module.exports = router;
