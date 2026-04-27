/**
 * 玄玑阁后端服务 - Vercel兼容版
 * 主入口文件
 */

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

// 根据环境选择数据库模块
const isVercel = process.env.VERCEL === '1';
const db = require(isVercel ? './database/db.vercel' : './database/db');

const app = express();
const PORT = process.env.PORT || 3001;

// 中间件
app.use(cors());
app.use(express.json());

// Vercel环境下不提供静态文件服务
if (!isVercel) {
  app.use(express.static(path.join(__dirname, '../frontend/build')));
}

// 初始化数据库
async function initApp() {
  try {
    await db.initDatabase();
    await db.initTables();
    console.log('📦 数据库初始化完成');
    await loadRoutes();
    startServer();
  } catch (error) {
    console.error('❌ 应用初始化失败:', error);
    process.exit(1);
  }
}

// 动态加载路由
async function loadRoutes() {
  const huangliRouter = require('./routes/huangli');
  const horoscopeRouter = require('./routes/horoscope');
  const tarotRouter = require('./routes/tarot');
  const mbtiRouter = require('./routes/mbti');
  const aiRouter = require('./routes/ai');

  app.use('/api/huangli', huangliRouter);
  app.use('/api/horoscope', horoscopeRouter);
  app.use('/api/tarot', tarotRouter);
  app.use('/api/mbti', mbtiRouter);
  app.use('/api/ai', aiRouter);
}

// 启动服务器
function startServer() {
  // 健康检查
  app.get('/api/health', (req, res) => {
    res.json({ 
      status: 'ok', 
      message: '玄玑阁服务运行正常',
      platform: isVercel ? 'Vercel' : 'Local',
      database: 'SQLite',
      timestamp: new Date().toISOString()
    });
  });

  // Vercel环境下前端路由由前端处理
  if (!isVercel) {
    app.get('*', (req, res) => {
      res.sendFile(path.join(__dirname, '../frontend/build/index.html'));
    });
  }

  // 错误处理
  app.use((err, req, res, next) => {
    console.error('Error:', err.message);
    res.status(500).json({ 
      error: '服务器内部错误',
      message: err.message
    });
  });

  console.log('🚀 玄玑阁服务已启动');
}

// 启动应用
initApp();

// Vercel导出
module.exports = app;
