/**
 * 星座运势控制器
 */

// 12星座数据
const CONSTELLATIONS = [
  { name: '白羊座', nameEn: 'Aries', date: '3.21-4.19', element: '火象', ruler: '火星',
    traits: ['热情', '冲动', '勇敢', '直率'] },
  { name: '金牛座', nameEn: 'Taurus', date: '4.20-5.20', element: '土象', ruler: '金星',
    traits: ['稳重', '务实', '固执', '享乐'] },
  { name: '双子座', nameEn: 'Gemini', date: '5.21-6.21', element: '风象', ruler: '水星',
    traits: ['机智', '善变', '好奇', '社交'] },
  { name: '巨蟹座', nameEn: 'Cancer', date: '6.22-7.22', element: '水象', ruler: '月亮',
    traits: ['敏感', '顾家', '情绪化', '保护'] },
  { name: '狮子座', nameEn: 'Leo', date: '7.23-8.22', element: '火象', ruler: '太阳',
    traits: ['自信', '慷慨', '戏剧化', '领导'] },
  { name: '处女座', nameEn: 'Virgo', date: '8.23-9.22', element: '土象', ruler: '水星',
    traits: ['完美主义', '分析', '挑剔', '服务'] },
  { name: '天秤座', nameEn: 'Libra', date: '9.23-10.23', element: '风象', ruler: '金星',
    traits: ['和谐', '公正', '犹豫', '优雅'] },
  { name: '天蝎座', nameEn: 'Scorpio', date: '10.24-11.22', element: '水象', ruler: '冥王星',
    traits: ['神秘', '专注', '极端', '洞察'] },
  { name: '射手座', nameEn: 'Sagittarius', date: '11.23-12.21', element: '火象', ruler: '木星',
    traits: ['乐观', '自由', '哲学', '冒险'] },
  { name: '摩羯座', nameEn: 'Capricorn', date: '12.22-1.19', element: '土象', ruler: '土星',
    traits: ['务实', '野心', '严肃', '责任'] },
  { name: '水瓶座', nameEn: 'Aquarius', date: '1.20-2.18', element: '风象', ruler: '天王星',
    traits: ['独立', '创新', '人道', '叛逆'] },
  { name: '双鱼座', nameEn: 'Pisces', date: '2.19-3.20', element: '水象', ruler: '海王星',
    traits: ['浪漫', '直觉', '逃避', '艺术'] }
];

// 运势模板
const FORTUNE_TEMPLATES = {
  love: {
    high: ['桃花运旺盛，有望遇到心仪对象', '感情甜蜜，适合表白或加深关系', '魅力爆棚，异性缘极佳'],
    medium: ['感情稳定，需要更多沟通', '保持耐心，好事需要时间', '注意理解对方的需求'],
    low: ['感情方面可能遇到挑战', '需要反思自己在关系中的角色', '暂时不适合做重大决定']
  },
  career: {
    high: ['事业运势上升，把握机会', '贵人相助，项目顺利推进', '创意满满，获得认可'],
    medium: ['工作稳定，稳步前进', '需要更多耐心和努力', '学习新技能的好时机'],
    low: ['工作压力较大，注意调节', '避免冲动决策', '可能需要调整方向']
  },
  wealth: {
    high: ['财运亨通，有意外收获', '投资理财收益不错', '适合进行财务规划'],
    medium: ['财运平稳，量入为出', '避免不必要的开支', '关注长期投资'],
    low: ['注意财务风险', '不宜大额投资', '可能需要调整消费习惯']
  },
  health: {
    high: ['精力充沛，状态极佳', '适合开始新的健身计划', '身心平衡，心情愉悦'],
    medium: ['注意劳逸结合', '保持规律作息', '适当放松身心'],
    low: ['注意休息，避免过劳', '关注身体信号', '必要时就医检查']
  }
};

/**
 * 计算运势分数
 */
function calculateScores(constellation, date) {
  const seed = constellation.charCodeAt(0) + date.getDate() + date.getMonth() * 31;
  
  // 生成60-95之间的分数
  const generateScore = (base) => {
    return Math.min(95, Math.max(60, 60 + (seed + base) % 36));
  };
  
  return {
    overall: generateScore(0),
    love: generateScore(1),
    career: generateScore(2),
    wealth: generateScore(3),
    health: generateScore(4)
  };
}

/**
 * 获取运势文案
 */
function getFortuneText(score, type) {
  const level = score >= 80 ? 'high' : score >= 65 ? 'medium' : 'low';
  const templates = FORTUNE_TEMPLATES[type][level];
  return templates[Math.floor(Math.random() * templates.length)];
}

/**
 * 获取星座列表
 */
exports.getList = async (req, res) => {
  res.json({
    success: true,
    data: CONSTELLATIONS
  });
};

/**
 * 获取今日运势
 */
exports.getDaily = async (req, res) => {
  try {
    const { constellation } = req.params;
    const sign = CONSTELLATIONS.find(s => s.name === constellation);
    
    if (!sign) {
      return res.status(400).json({ success: false, message: '请输入正确的星座名称' });
    }
    
    const today = new Date();
    const scores = calculateScores(constellation, today);
    
    res.json({
      success: true,
      data: {
        constellation: sign,
        date: today.toISOString().split('T')[0],
        scores: {
          overall: scores.overall,
          love: scores.love,
          career: scores.career,
          wealth: scores.wealth,
          health: scores.health
        },
        readings: {
          overall: getFortuneText(scores.overall, 'career'),
          love: getFortuneText(scores.love, 'love'),
          career: getFortuneText(scores.career, 'career'),
          wealth: getFortuneText(scores.wealth, 'wealth'),
          health: getFortuneText(scores.health, 'health')
        },
        luckyColor: ['红色', '金色', '蓝色', '绿色', '紫色'][scores.overall % 5],
        luckyNumber: (scores.overall % 9) + 1,
        luckyDirection: ['东方', '南方', '西方', '北方', '东南'][scores.overall % 5]
      },
      disclaimer: '本内容仅供娱乐参考 ✨'
    });
  } catch (error) {
    res.status(500).json({ success: false, message: '获取运势失败' });
  }
};

/**
 * 获取本周运势
 */
exports.getWeekly = async (req, res) => {
  try {
    const { constellation } = req.params;
    const sign = CONSTELLATIONS.find(s => s.name === constellation);
    
    if (!sign) {
      return res.status(400).json({ success: false, message: '请输入正确的星座名称' });
    }
    
    const today = new Date();
    const weekStart = new Date(today);
    weekStart.setDate(today.getDate() - today.getDay() + 1);
    
    const scores = calculateScores(constellation, weekStart);
    
    res.json({
      success: true,
      data: {
        constellation: sign,
        weekStart: weekStart.toISOString().split('T')[0],
        weekEnd: new Date(weekStart.getTime() + 6 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        overallScore: scores.overall,
        summary: `本周${sign.name}整体运势${scores.overall >= 75 ? '不错' : scores.overall >= 60 ? '平稳' : '需要多加注意'}。${getFortuneText(scores.overall, 'career')}`,
        focus: scores.career > scores.love ? '事业' : '感情',
        advice: '保持积极心态，把握机会，注意休息。',
        dailyForecast: Array(7).fill(0).map((_, i) => ({
          day: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'][i],
          score: Math.min(95, Math.max(50, scores.overall + (i - 3) * 5 + Math.floor(Math.random() * 10)))
        }))
      },
      disclaimer: '本内容仅供娱乐参考 ✨'
    });
  } catch (error) {
    res.status(500).json({ success: false, message: '获取运势失败' });
  }
};

/**
 * 获取本月运势
 */
exports.getMonthly = async (req, res) => {
  try {
    const { constellation } = req.params;
    const sign = CONSTELLATIONS.find(s => s.name === constellation);
    
    if (!sign) {
      return res.status(400).json({ success: false, message: '请输入正确的星座名称' });
    }
    
    const today = new Date();
    const monthStart = new Date(today.getFullYear(), today.getMonth(), 1);
    const scores = calculateScores(constellation, monthStart);
    
    res.json({
      success: true,
      data: {
        constellation: sign,
        month: `${today.getFullYear()}年${today.getMonth() + 1}月`,
        scores,
        summary: `本月${sign.name}整体运势呈现${scores.overall >= 75 ? '上升' : scores.overall >= 60 ? '平稳' : '波动'}趋势。`,
        highlights: [
          '月初适合处理重要事务',
          '中旬注意人际沟通',
          '下旬有利于财务规划'
        ],
        advice: '保持耐心，循序渐进，抓住关键机会。'
      },
      disclaimer: '本内容仅供娱乐参考 ✨'
    });
  } catch (error) {
    res.status(500).json({ success: false, message: '获取运势失败' });
  }
};

/**
 * 星座配对
 */
exports.getMatch = async (req, res) => {
  try {
    const { sign1, sign2 } = req.params;
    
    const s1 = CONSTELLATIONS.find(s => s.name === sign1);
    const s2 = CONSTELLATIONS.find(s => s.name === sign2);
    
    if (!s1 || !s2) {
      return res.status(400).json({ success: false, message: '请输入正确的星座名称' });
    }
    
    // 简化的配对算法
    const compatibilityScore = 50 + Math.floor(Math.random() * 50);
    
    res.json({
      success: true,
      data: {
        sign1: s1,
        sign2: s2,
        compatibilityScore,
        level: compatibilityScore >= 80 ? '非常般配' : compatibilityScore >= 60 ? '比较和谐' : '需要磨合',
        analysis: `${s1.name}和${s2.name}的配对${compatibilityScore >= 70 ? '很有潜力' : '需要双方共同努力'}。`,
        strengths: ['互相吸引', '可以学习对方优点', '有共同的成长空间'],
        challenges: ['性格差异需要磨合', '沟通方式不同', '需要更多理解'],
        advice: '真诚沟通，互相尊重，共同成长。'
      },
      disclaimer: '本内容仅供娱乐参考 ✨'
    });
  } catch (error) {
    res.status(500).json({ success: false, message: '获取配对分析失败' });
  }
};
