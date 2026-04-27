/**
 * 黄历控制器
 * 核心业务逻辑
 */

// 黄历数据（简化版，实际应使用完整数据集）
const HUANGLI_DATA = require('../data/huangli.json');

// 天干地支
const TIANGAN = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
const DIZHI = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];

// 宜忌分类
const YI_ITEMS = ['祭祀', '祈福', '开业', '嫁娶', '出行', '搬家', '签约', '动土', '安床', '求医'];
const JI_ITEMS = ['动土', '嫁娶', '出行', '搬家', '签约', '开业', '安葬', '诉讼', '动工', '拆迁'];

/**
 * 计算农历日期
 * 简化版算法，实际应使用专业库如 lunar-javascript
 */
function getLunarDate(date) {
  // 这里简化处理，实际需要完整的农历转换算法
  const lunarMonths = ['正月', '二月', '三月', '四月', '五月', '六月', 
                       '七月', '八月', '九月', '十月', '冬月', '腊月'];
  const lunarDays = ['初一', '初二', '初三', '初四', '初五', '初六', '初七', '初八', '初九', '初十',
                     '十一', '十二', '十三', '十四', '十五', '十六', '十七', '十八', '十九', '二十',
                     '廿一', '廿二', '廿三', '廿四', '廿五', '廿六', '廿七', '廿八', '廿九', '三十'];
  
  // 简化：基于日期的模拟数据
  const dayOfYear = Math.floor((date - new Date(date.getFullYear(), 0, 0)) / (1000 * 60 * 60 * 24));
  const lunarMonth = lunarMonths[(dayOfYear % 12)];
  const lunarDay = lunarDays[(dayOfYear % 30)];
  
  return { month: lunarMonth, day: lunarDay };
}

/**
 * 计算干支纪年
 */
function getGanzhiYear(year) {
  const ganIndex = (year - 4) % 10;
  const zhiIndex = (year - 4) % 12;
  return TIANGAN[ganIndex] + DIZHI[zhiIndex];
}

/**
 * 获取吉时
 */
function getJishi(date) {
  const hours = ['子时(23-1点)', '丑时(1-3点)', '寅时(3-5点)', '卯时(5-7点)',
                 '辰时(7-9点)', '巳时(9-11点)', '午时(11-13点)', '未时(13-15点)',
                 '申时(15-17点)', '酉时(17-19点)', '戌时(19-21点)', '亥时(21-23点)'];
  
  // 基于日期随机选择吉时
  const seed = date.getDate() + date.getMonth() * 31;
  const jishi = [];
  for (let i = 0; i < 3; i++) {
    jishi.push(hours[(seed + i * 4) % 12]);
  }
  return jishi;
}

/**
 * 获取今日宜忌
 */
function getYiJi(date) {
  const seed = date.getDate() + date.getMonth() * 31 + date.getFullYear() * 365;
  
  // 随机选择3-5个宜
  const yiCount = 3 + (seed % 3);
  const yi = [];
  const yiUsed = new Set();
  for (let i = 0; i < yiCount; i++) {
    let index = (seed + i * 7) % YI_ITEMS.length;
    while (yiUsed.has(index)) {
      index = (index + 1) % YI_ITEMS.length;
    }
    yiUsed.add(index);
    yi.push(YI_ITEMS[index]);
  }
  
  // 随机选择2-4个忌
  const jiCount = 2 + (seed % 3);
  const ji = [];
  const jiUsed = new Set();
  for (let i = 0; i < jiCount; i++) {
    let index = (seed + i * 5) % JI_ITEMS.length;
    while (jiUsed.has(index)) {
      index = (index + 1) % JI_ITEMS.length;
    }
    jiUsed.add(index);
    ji.push(JI_ITEMS[index]);
  }
  
  return { yi, ji };
}

/**
 * 获取吉方、吉色、幸运数字
 */
function getLucky(date) {
  const directions = ['东方', '东南', '南方', '西南', '西方', '西北', '北方', '东北'];
  const colors = ['红色', '橙色', '黄色', '绿色', '青色', '蓝色', '紫色', '金色', '白色', '黑色'];
  const seed = date.getDate() + date.getMonth() * 31;
  
  return {
    direction: directions[seed % 8],
    color: colors[seed % 10],
    number: (seed % 9) + 1
  };
}

/**
 * 获取今日黄历
 */
exports.getToday = async (req, res) => {
  try {
    const today = new Date();
    const huangli = generateHuangli(today);
    
    res.json({
      success: true,
      data: huangli,
      disclaimer: '本内容仅供娱乐参考，不作为决策依据'
    });
  } catch (error) {
    console.error('获取黄历失败:', error);
    res.status(500).json({ 
      success: false, 
      message: '获取黄历失败，请稍后重试' 
    });
  }
};

/**
 * 获取指定日期黄历
 */
exports.getByDate = async (req, res) => {
  try {
    const { date } = req.query;
    
    if (!date) {
      return res.status(400).json({ 
        success: false, 
        message: '请提供日期参数' 
      });
    }
    
    const targetDate = new Date(date);
    if (isNaN(targetDate.getTime())) {
      return res.status(400).json({ 
        success: false, 
        message: '日期格式错误，请使用YYYY-MM-DD格式' 
      });
    }
    
    const huangli = generateHuangli(targetDate);
    
    res.json({
      success: true,
      data: huangli,
      disclaimer: '本内容仅供娱乐参考，不作为决策依据'
    });
  } catch (error) {
    console.error('获取黄历失败:', error);
    res.status(500).json({ 
      success: false, 
      message: '获取黄历失败，请稍后重试' 
    });
  }
};

/**
 * 择吉查询
 */
exports.zejiQuery = async (req, res) => {
  try {
    const { type, startDate, endDate } = req.body;
    
    if (!type || !startDate || !endDate) {
      return res.status(400).json({ 
        success: false, 
        message: '请提供完整的查询参数' 
      });
    }
    
    const start = new Date(startDate);
    const end = new Date(endDate);
    
    if (start > end) {
      return res.status(400).json({ 
        success: false, 
        message: '开始日期不能晚于结束日期' 
      });
    }
    
    // 查找日期范围内的吉日
    const goodDays = [];
    const current = new Date(start);
    
    while (current <= end) {
      const huangli = generateHuangli(current);
      
      // 检查是否包含用户查询的事项
      if (huangli.yi.includes(type)) {
        goodDays.push({
          date: current.toISOString().split('T')[0],
          lunarDate: huangli.lunarDate,
          ganzhiYear: huangli.ganzhiYear,
          yi: huangli.yi,
          jishi: huangli.jishi
        });
      }
      
      current.setDate(current.getDate() + 1);
    }
    
    res.json({
      success: true,
      data: {
        type,
        dateRange: { startDate, endDate },
        goodDays,
        total: goodDays.length
      },
      disclaimer: '本内容仅供娱乐参考，不作为决策依据'
    });
  } catch (error) {
    console.error('择吉查询失败:', error);
    res.status(500).json({ 
      success: false, 
      message: '择吉查询失败，请稍后重试' 
    });
  }
};

/**
 * 获取24节气
 */
exports.getJieqi = async (req, res) => {
  try {
    const { year = new Date().getFullYear() } = req.query;
    
    // 24节气数据（简化版）
    const jieqi = [
      { name: '立春', date: `${year}-02-04` },
      { name: '雨水', date: `${year}-02-19` },
      { name: '惊蛰', date: `${year}-03-06` },
      { name: '春分', date: `${year}-03-21` },
      { name: '清明', date: `${year}-04-05` },
      { name: '谷雨', date: `${year}-04-20` },
      { name: '立夏', date: `${year}-05-06` },
      { name: '小满', date: `${year}-05-21` },
      { name: '芒种', date: `${year}-06-06` },
      { name: '夏至', date: `${year}-06-21` },
      { name: '小暑', date: `${year}-07-07` },
      { name: '大暑', date: `${year}-07-23` },
      { name: '立秋', date: `${year}-08-08` },
      { name: '处暑', date: `${year}-08-23` },
      { name: '白露', date: `${year}-09-08` },
      { name: '秋分', date: `${year}-09-23` },
      { name: '寒露', date: `${year}-10-08` },
      { name: '霜降', date: `${year}-10-24` },
      { name: '立冬', date: `${year}-11-08` },
      { name: '小雪', date: `${year}-11-22` },
      { name: '大雪', date: `${year}-12-07` },
      { name: '冬至', date: `${year}-12-22` },
      { name: '小寒', date: `${year + 1}-01-06` },
      { name: '大寒', date: `${year + 1}-01-20` }
    ];
    
    res.json({
      success: true,
      data: jieqi,
      disclaimer: '本内容仅供娱乐参考'
    });
  } catch (error) {
    console.error('获取节气失败:', error);
    res.status(500).json({ 
      success: false, 
      message: '获取节气失败，请稍后重试' 
    });
  }
};

/**
 * 生成黄历数据
 */
function generateHuangli(date) {
  const lunar = getLunarDate(date);
  const ganzhi = getGanzhiYear(date.getFullYear());
  const yiji = getYiJi(date);
  const jishi = getJishi(date);
  const lucky = getLucky(date);
  
  return {
    date: date.toISOString().split('T')[0],
    year: date.getFullYear(),
    month: date.getMonth() + 1,
    day: date.getDate(),
    weekday: ['日', '一', '二', '三', '四', '五', '六'][date.getDay()],
    lunarDate: `${lunar.month}${lunar.day}`,
    ganzhiYear: `${ganzhi}年`,
    yi: yiji.yi,
    ji: yiji.ji,
    jishi: jishi,
    luckyDirection: lucky.direction,
    luckyColor: lucky.color,
    luckyNumber: lucky.number
  };
}
