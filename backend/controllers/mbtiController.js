/**
 * MBTI控制器
 */

// MBTI类型描述
const MBTI_TYPES = {
  'INTJ': {
    name: '建筑师',
    nickname: '战略家',
    rare: '2%',
    traits: ['独立', '果断', '战略思维', '目标导向'],
    strengths: '擅长长期规划，善于发现模式和解决方案',
    weaknesses: '可能显得冷漠，对他人期望过高',
    careers: ['科学家', '工程师', '分析师', '建筑师'],
    celebrities: ['埃隆·马斯克', '马克·扎克伯格']
  },
  'INTP': {
    name: '逻辑学家',
    nickname: '思考者',
    rare: '3%',
    traits: ['分析', '创新', '好奇', '独立'],
    strengths: '擅长解决复杂问题，思维灵活',
    weaknesses: '可能过于理想化，行动力不足',
    careers: ['程序员', '科学家', '哲学家', '数学家'],
    celebrities: ['爱因斯坦', '比尔·盖茨']
  },
  'ENTJ': {
    name: '指挥官',
    nickname: '领导者',
    rare: '3%',
    traits: ['领导力', '自信', '决断', '高效'],
    strengths: '天生的领导者，善于激励他人',
    weaknesses: '可能过于强势，忽视他人感受',
    careers: ['CEO', '律师', '企业家', '管理顾问'],
    celebrities: ['史蒂夫·乔布斯']
  },
  'ENTP': {
    name: '辩论家',
    nickname: '创新者',
    rare: '3%',
    traits: ['创新', '机智', '好辩', '适应性强'],
    strengths: '思维敏捷，善于发现新可能',
    weaknesses: '可能缺乏耐心，难以坚持',
    careers: ['创业者', '顾问', '记者', '演员'],
    celebrities: ['本杰明·富兰克林']
  },
  'INFJ': {
    name: '提倡者',
    nickname: '理想主义者',
    rare: '1%',
    traits: ['洞察力', '理想主义', '敏感', '有原则'],
    strengths: '深刻理解他人，追求有意义的目标',
    weaknesses: '可能过于完美主义，容易倦怠',
    careers: ['心理咨询师', '作家', '教师', '非营利组织'],
    celebrities: ['马丁·路德·金', '特蕾莎修女']
  },
  'INFP': {
    name: '调停者',
    nickname: '治愈者',
    rare: '4%',
    traits: ['理想主义', '创意', '敏感', '价值观导向'],
    strengths: '富有同情心，善于理解他人',
    weaknesses: '可能过于敏感，难以面对冲突',
    careers: ['作家', '艺术家', '心理咨询师', '设计师'],
    celebrities: ['莎士比亚', 'J.K.罗琳']
  },
  'ENFJ': {
    name: '主人公',
    nickname: '导师',
    rare: '2%',
    traits: ['魅力', '同理心', '领导力', '激励他人'],
    strengths: '善于激发他人潜能，天生的导师',
    weaknesses: '可能过于关注他人，忽视自己',
    careers: ['教师', 'HR', '政治家', '教练'],
    celebrities: ['奥巴马', '奥普拉']
  },
  'ENFP': {
    name: '竞选者',
    nickname: '启发者',
    rare: '8%',
    traits: ['热情', '创意', '社交', '乐观'],
    strengths: '感染力强，善于发现可能性',
    weaknesses: '可能注意力分散，难以专注',
    careers: ['演员', '记者', '顾问', '创业者'],
    celebrities: ['罗宾·威廉姆斯']
  },
  'ISTJ': {
    name: '物流师',
    nickname: '检查员',
    rare: '12%',
    traits: ['可靠', '务实', '有条理', '负责任'],
    strengths: '值得信赖，执行力强',
    weaknesses: '可能过于固守规则，不够灵活',
    careers: ['会计师', '审计师', '公务员', '法官'],
    celebrities: ['沃伦·巴菲特']
  },
  'ISFJ': {
    name: '守卫者',
    nickname: '保护者',
    rare: '13%',
    traits: ['忠诚', '可靠', '耐心', '关心他人'],
    strengths: '善于照顾他人，责任心强',
    weaknesses: '可能过于自我牺牲，难以说"不"',
    careers: ['护士', '教师', '社工', '行政'],
    celebrities: ['贝永·诺尔斯']
  },
  'ESTJ': {
    name: '总经理',
    nickname: '执行者',
    rare: '9%',
    traits: ['组织', '务实', '领导', '传统'],
    strengths: '执行力强，善于管理',
    weaknesses: '可能过于严格，缺乏灵活性',
    careers: ['经理', '军人', '法官', '银行家'],
    celebrities: ['桑德拉·戴·奥康纳']
  },
  'ESFJ': {
    name: '执政官',
    nickname: '照顾者',
    rare: '12%',
    traits: ['社交', '关心他人', '合作', '传统'],
    strengths: '善于维系关系，乐于助人',
    weaknesses: '可能过于在意他人看法',
    careers: ['护士', '教师', '销售', 'HR'],
    celebrities: ['泰勒·斯威夫特']
  },
  'ISTP': {
    name: '鉴赏家',
    nickname: '工匠',
    rare: '5%',
    traits: ['实用', '灵活', '分析', '冒险'],
    strengths: '善于解决实际问题，冷静应变',
    weaknesses: '可能显得冷漠，不喜欢承诺',
    careers: ['工程师', '飞行员', '技师', '程序员'],
    celebrities: ['克林特·伊斯特伍德']
  },
  'ISFP': {
    name: '探险家',
    nickname: '艺术家',
    rare: '9%',
    traits: ['艺术', '敏感', '灵活', '独立'],
    strengths: '审美能力强，忠于自我',
    weaknesses: '可能过于敏感，不喜欢冲突',
    careers: ['艺术家', '设计师', '厨师', '音乐家'],
    celebrities: ['迈克尔·杰克逊', '大卫·贝克汉姆']
  },
  'ESTP': {
    name: '企业家',
    nickname: '实干家',
    rare: '4%',
    traits: ['行动', '务实', '社交', '冒险'],
    strengths: '善于抓住机会，行动力强',
    weaknesses: '可能冲动，缺乏长期规划',
    careers: ['销售', '运动员', '企业家', '消防员'],
    celebrities: ['唐纳德·特朗普']
  },
  'ESFP': {
    name: '表演者',
    nickname: '娱乐家',
    rare: '9%',
    traits: ['外向', '热情', '社交', '享乐'],
    strengths: '善于活跃气氛，乐观积极',
    weaknesses: '可能难以专注，逃避问题',
    careers: ['演员', '主持人', '销售', '旅游导游'],
    celebrities: ['玛丽莲·梦露', '威尔·史密斯']
  }
};

// 简化的测试题目
const QUESTIONS = [
  { id: 1, dimension: 'EI', question: '在社交聚会中，你通常会？', 
    options: ['主动和陌生人攀谈', '待在熟悉的朋友身边'] },
  { id: 2, dimension: 'EI', question: '独处时，你通常会？', 
    options: ['感到无聊，想要社交', '享受安静时光'] },
  { id: 3, dimension: 'EI', question: '你更喜欢？', 
    options: ['热闹的聚会', '小型亲密的聚会'] },
  { id: 4, dimension: 'SN', question: '你更关注？', 
    options: ['现实和具体的事物', '可能性和抽象概念'] },
  { id: 5, dimension: 'SN', question: '你更相信？', 
    options: ['经验和事实', '直觉和灵感'] },
  { id: 6, dimension: 'SN', question: '阅读时，你更喜欢？', 
    options: ['具体的故事和事实', '理论和抽象概念'] },
  { id: 7, dimension: 'TF', question: '做决定时，你更看重？', 
    options: ['逻辑和理性', '情感和价值观'] },
  { id: 8, dimension: 'TF', question: '他人会形容你为？', 
    options: ['理性的', '有同情心的'] },
  { id: 9, dimension: 'TF', question: '你更容易被什么打动？', 
    options: ['有力的论证', '感人的故事'] },
  { id: 10, dimension: 'JP', question: '你更喜欢？', 
    options: ['有计划地行事', '随机应变'] },
  { id: 11, dimension: 'JP', question: '你的工作风格是？', 
    options: ['提前完成', '最后期限前完成'] },
  { id: 12, dimension: 'JP', question: '你更倾向于？', 
    options: ['有明确结论', '保持开放选项'] }
];

/**
 * 获取测试题目
 */
exports.getQuestions = async (req, res) => {
  res.json({
    success: true,
    data: {
      total: QUESTIONS.length,
      questions: QUESTIONS,
      instructions: '请根据你的真实想法选择最符合的选项，没有对错之分。'
    }
  });
};

/**
 * 提交测试
 */
exports.submit = async (req, res) => {
  try {
    const { answers } = req.body;
    
    if (!answers || answers.length !== QUESTIONS.length) {
      return res.status(400).json({ 
        success: false, 
        message: '请完成所有题目' 
      });
    }
    
    // 计算各维度得分
    const scores = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
    
    answers.forEach((answer, index) => {
      const question = QUESTIONS[index];
      const dimension = question.dimension;
      
      if (dimension === 'EI') {
        answer === 0 ? scores.E++ : scores.I++;
      } else if (dimension === 'SN') {
        answer === 0 ? scores.S++ : scores.N++;
      } else if (dimension === 'TF') {
        answer === 0 ? scores.T++ : scores.F++;
      } else if (dimension === 'JP') {
        answer === 0 ? scores.J++ : scores.P++;
      }
    });
    
    // 确定MBTI类型
    const type = 
      (scores.E >= scores.I ? 'E' : 'I') +
      (scores.S >= scores.N ? 'S' : 'N') +
      (scores.T >= scores.F ? 'T' : 'F') +
      (scores.J >= scores.P ? 'J' : 'P');
    
    const typeInfo = MBTI_TYPES[type];
    
    res.json({
      success: true,
      data: {
        type,
        typeInfo: {
          name: typeInfo.name,
          nickname: typeInfo.nickname,
          rare: typeInfo.rare,
          traits: typeInfo.traits
        },
        scores: {
          EI: { E: scores.E, I: scores.I, result: scores.E >= scores.I ? 'E' : 'I' },
          SN: { S: scores.S, N: scores.N, result: scores.S >= scores.N ? 'S' : 'N' },
          TF: { T: scores.T, F: scores.F, result: scores.T >= scores.F ? 'T' : 'F' },
          JP: { J: scores.J, P: scores.P, result: scores.J >= scores.P ? 'J' : 'P' }
        }
      },
      disclaimer: '本测试仅供娱乐参考 ✨'
    });
  } catch (error) {
    res.status(500).json({ success: false, message: '计算结果失败' });
  }
};

/**
 * 获取详细结果
 */
exports.getResult = async (req, res) => {
  try {
    const { type } = req.params;
    const typeInfo = MBTI_TYPES[type.toUpperCase()];
    
    if (!typeInfo) {
      return res.status(400).json({ 
        success: false, 
        message: '请输入正确的MBTI类型' 
      });
    }
    
    res.json({
      success: true,
      data: {
        type,
        ...typeInfo
      },
      disclaimer: '本内容仅供娱乐参考 ✨'
    });
  } catch (error) {
    res.status(500).json({ success: false, message: '获取结果失败' });
  }
};

/**
 * 获取所有类型
 */
exports.getAllTypes = async (req, res) => {
  res.json({
    success: true,
    data: Object.entries(MBTI_TYPES).map(([type, info]) => ({
      type,
      name: info.name,
      nickname: info.nickname,
      rare: info.rare,
      traits: info.traits
    }))
  });
};
