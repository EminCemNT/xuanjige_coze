/**
 * 数据库初始化脚本
 * 用于手动初始化数据库和示例数据
 */

require('dotenv').config();
const db = require('./db');

async function init() {
  console.log('🔧 开始初始化数据库...\n');

  try {
    // 初始化数据库连接
    await db.initDatabase();
    
    // 初始化表结构
    await db.initTables();
    
    console.log('\n📊 正在插入示例数据...');

    // 插入示例黄历数据
    const today = new Date().toISOString().split('T')[0];
    const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];
    
    await db.insert(`
      INSERT OR IGNORE INTO huangli_records (date, lunar_month, lunar_day, ganzhi_year, yi, ji, jishi, lucky_direction, lucky_color, lucky_number)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [today, '三月', '初八', '甲辰年', JSON.stringify(['祭祀', '祈福', '出行']), JSON.stringify(['动土', '安葬']), JSON.stringify(['卯时', '午时', '申时']), '东', '红色', '3,7']);

    await db.insert(`
      INSERT OR IGNORE INTO huangli_records (date, lunar_month, lunar_day, ganzhi_year, yi, ji, jishi, lucky_direction, lucky_color, lucky_number)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [tomorrow, '三月', '初九', '甲辰年', JSON.stringify(['开业', '搬家', '签约']), JSON.stringify(['嫁娶', '诉讼']), JSON.stringify(['辰时', '午时', '戌时']), '南', '黄色', '5,8']);

    // 插入示例用户数据
    await db.insert(`
      INSERT OR IGNORE INTO users (openid, nickname, constellation, mbti_type, birth_date, gender)
      VALUES (?, ?, ?, ?, ?, ?)
    `, ['test_user_001', '测试用户', '天蝎座', 'INTJ', '1990-01-01', 1]);

    console.log('✅ 示例数据插入完成\n');
    console.log('数据库路径:', process.env.DB_PATH || './database/xuanjige.db');
    console.log('\n📋 可用表:');
    
    const tables = await db.query("SELECT name FROM sqlite_master WHERE type='table'");
    tables.forEach(t => console.log('  -', t.name));

  } catch (error) {
    console.error('❌ 初始化失败:', error);
    process.exit(1);
  } finally {
    db.close();
    console.log('\n✨ 初始化完成!');
    process.exit(0);
  }
}

init();
