/**
 * 玄玑阁后端服务
 * 主入口文件 - SQLite版本
 */

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

// 导入数据库模块
const db = require('./database/db');

const app = express();
const PORT = process.env.PORT || 3001;

// 中间件
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend/build')));

// 初始化数据库
async function initApp() {
  try {
    // 初始化数据库连接
    await db.initDatabase();
    
    // 初始化数据库表
    await db.initTables();
    
    console.log('📦 数据库初始化完成');
    
    // 加载路由
    await loadRoutes();
    
    // 启动服务器
    startServer();
    
  } catch (error) {
    console.error('❌ 应用初始化失败:', error);
    process.exit(1);
  }
}

// 动态加载路由
async function loadRoutes() {
  // 导入路由
  const huangliRouter = require('./routes/huangli');
  const horoscopeRouter = require('./routes/horoscope');
  const tarotRouter = require('./routes/tarot');
  const mbtiRouter = require('./routes/mbti');
  const aiRouter = require('./routes/ai');

  // API路由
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
      database: 'SQLite',
      dbPath: process.env.DB_PATH || './database/xuanjige.db'
    });
  });

  // 前端路由回退
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/build/index.html'));
  });

  // 错误处理中间件
  app.use((err, req, res, next) => {
    console.error('Error:', err.message);
    res.status(500).json({ 
      error: '服务器内部错误',
      message: '请稍后重试'
    });
  });

  // 启动监听
  app.listen(PORT, () => {
    console.log('═'.repeat(50));
    console.log(`🚀 玄玑阁服务已启动: http://localhost:${PORT}`);
    console.log(`📅 黄历API: http://localhost:${PORT}/api/huangli`);
    console.log(`⭐ 星座API: http://localhost:${PORT}/api/horoscope`);
    console.log(`🎴 塔罗API: http://localhost:${PORT}/api/tarot`);
    console.log(`🧠 MBTI API: http://localhost:${PORT}/api/mbti`);
    console.log(`📦 数据库: ${process.env.DB_PATH || './database/xuanjige.db'}`);
    console.log('═'.repeat(50));
  });
}

// 优雅关闭
process.on('SIGINT', () => {
  console.log('\n🛑 正在关闭服务...');
  db.close();
  process.exit(0);
});

process.on('SIGTERM', () => {
  console.log('\n🛑 正在关闭服务...');
  db.close();
  process.exit(0);
});

// 启动应用
initApp();

module.exports = app;
