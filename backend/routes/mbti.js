/**
 * MBTI路由
 */

const express = require('express');
const router = express.Router();
const mbtiController = require('../controllers/mbtiController');

// 获取测试题目
router.get('/questions', mbtiController.getQuestions);

// 提交测试
router.post('/submit', mbtiController.submit);

// 获取结果
router.get('/result/:type', mbtiController.getResult);

// 获取所有类型
router.get('/types', mbtiController.getAllTypes);

module.exports = router;
