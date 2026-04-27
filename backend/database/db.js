/**
 * SQLite 数据库连接模块
 * 玄玑阁 - 本地测试用数据库
 */

const sqlite3 = require('sqlite3').verbose();
const fs = require('fs');
const path = require('path');

// 获取数据库路径
const dbPath = process.env.DB_PATH || './database/xuanjige.db';
const dbDir = path.dirname(path.resolve(dbPath));

// 确保数据库目录存在
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}

// 创建数据库连接
let db = null;

/**
 * 初始化数据库连接
 */
function initDatabase() {
  return new Promise((resolve, reject) => {
    // 如果数据库已存在，先关闭
    if (db) {
      db.close();
    }

    // 创建新的数据库连接
    db = new sqlite3.Database(dbPath, (err) => {
      if (err) {
        console.error('❌ 数据库连接失败:', err.message);
        reject(err);
        return;
      }
      console.log('✅ SQLite 数据库连接成功:', dbPath);
      resolve(db);
    });
  });
}

/**
 * 执行 SQL 脚本初始化数据库表
 */
async function initTables() {
  const schemaPath = path.join(__dirname, 'schema.sqlite');
  
  return new Promise((resolve, reject) => {
    fs.readFile(schemaPath, 'utf8', async (err, schema) => {
      if (err) {
        console.error('❌ 读取 schema 文件失败:', err.message);
        reject(err);
        return;
      }

      // 分割并执行每条 SQL
      const statements = schema
        .split(';')
        .map(s => s.trim())
        .filter(s => s.length > 0 && !s.startsWith('--'));

      for (const statement of statements) {
        await new Promise((res, rej) => {
          db.run(statement, [], function(err) {
            if (err) {
              console.error('❌ 执行 SQL 失败:', err.message);
              console.error('SQL:', statement);
              rej(err);
              return;
            }
            res();
          });
        });
      }

      console.log('✅ 数据库表初始化完成');
      resolve();
    });
  });
}

/**
 * 执行查询（带参数）
 */
function query(sql, params = []) {
  return new Promise((resolve, reject) => {
    if (!db) {
      reject(new Error('数据库未初始化'));
      return;
    }
    
    db.all(sql, params, (err, rows) => {
      if (err) {
        reject(err);
        return;
      }
      resolve(rows);
    });
  });
}

/**
 * 执行单条查询
 */
function queryOne(sql, params = []) {
  return new Promise((resolve, reject) => {
    if (!db) {
      reject(new Error('数据库未初始化'));
      return;
    }
    
    db.get(sql, params, (err, row) => {
      if (err) {
        reject(err);
        return;
      }
      resolve(row);
    });
  });
}

/**
 * 执行插入
 */
function insert(sql, params = []) {
  return new Promise((resolve, reject) => {
    if (!db) {
      reject(new Error('数据库未初始化'));
      return;
    }
    
    db.run(sql, params, function(err) {
      if (err) {
        reject(err);
        return;
      }
      resolve(this.lastID);
    });
  });
}

/**
 * 执行更新/删除
 */
function execute(sql, params = []) {
  return new Promise((resolve, reject) => {
    if (!db) {
      reject(new Error('数据库未初始化'));
      return;
    }
    
    db.run(sql, params, function(err) {
      if (err) {
        reject(err);
        return;
      }
      resolve(this.changes);
    });
  });
}

/**
 * 关闭数据库连接
 */
function close() {
  if (db) {
    db.close();
    db = null;
    console.log('🔌 数据库连接已关闭');
  }
}

/**
 * 获取数据库实例（用于高级操作）
 */
function getDb() {
  return db;
}

module.exports = {
  initDatabase,
  initTables,
  query,
  queryOne,
  insert,
  execute,
  close,
  getDb
};
