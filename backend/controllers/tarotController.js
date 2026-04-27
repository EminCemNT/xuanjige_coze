/**
 * 塔罗控制器
 * 核心占卜逻辑
 */

// 78张塔罗牌数据
const TAROT_CARDS = {
  major: [
    { id: 0, name: '愚者', nameEn: 'The Fool', keywords: ['开始', '冒险', '纯真', '自由'], 
      upright: '新的开始，勇敢迈出第一步，保持开放心态',
      reversed: '鲁莽行事，缺乏计划，拒绝成长' },
    { id: 1, name: '魔术师', nameEn: 'The Magician', keywords: ['创造', '技能', '意志力'],
      upright: '有能力实现目标，资源充足，把握机遇',
      reversed: '才华浪费，欺骗，缺乏方向' },
    { id: 2, name: '女祭司', nameEn: 'The High Priestess', keywords: ['直觉', '神秘', '潜意识'],
      upright: '倾听内心声音，事情尚未明朗，保持耐心',
      reversed: '忽视直觉，秘密被揭露，表面化' },
    { id: 3, name: '女皇', nameEn: 'The Empress', keywords: ['丰收', '母性', '创造'],
      upright: '丰收与富足，创造与养育，享受生活',
      reversed: '创作瓶颈，过度依赖，忽视自我' },
    { id: 4, name: '皇帝', nameEn: 'The Emperor', keywords: ['权威', '结构', '控制'],
      upright: '权威与领导，稳定与秩序，果断决策',
      reversed: '专制独裁，过度控制，缺乏弹性' },
    { id: 5, name: '教皇', nameEn: 'The Hierophant', keywords: ['传统', '信仰', '教育'],
      upright: '遵循传统，寻求指引，精神成长',
      reversed: '打破常规，个人信念，叛逆' },
    { id: 6, name: '恋人', nameEn: 'The Lovers', keywords: ['爱情', '选择', '和谐'],
      upright: '爱情来临，重要选择，和谐关系',
      reversed: '价值观冲突，不忠，选择困难' },
    { id: 7, name: '战车', nameEn: 'The Chariot', keywords: ['胜利', '意志', '决心'],
      upright: '克服障碍，坚定前行，胜利在望',
      reversed: '失去方向，缺乏控制，挫败' },
    { id: 8, name: '力量', nameEn: 'Strength', keywords: ['勇气', '耐心', '内在力量'],
      upright: '内在力量，温柔克服困难，坚持不懈',
      reversed: '自我怀疑，缺乏勇气，软弱' },
    { id: 9, name: '隐士', nameEn: 'The Hermit', keywords: ['内省', '孤独', '智慧'],
      upright: '内省沉思，寻求真理，独处时光',
      reversed: '孤立隔绝，拒绝帮助，逃避' },
    { id: 10, name: '命运之轮', nameEn: 'Wheel of Fortune', keywords: ['变化', '机遇', '命运'],
      upright: '时来运转，命运转折，把握机会',
      reversed: '运气不佳，抗拒改变，恶性循环' },
    { id: 11, name: '正义', nameEn: 'Justice', keywords: ['公正', '真相', '平衡'],
      upright: '公正裁决，真相大白，因果循环',
      reversed: '不公正，逃避责任，偏见' },
    { id: 12, name: '倒吊人', nameEn: 'The Hanged Man', keywords: ['牺牲', '等待', '新视角'],
      upright: '暂时停顿，换个角度看问题，放下执念',
      reversed: '无谓牺牲，拖延，僵局' },
    { id: 13, name: '死神', nameEn: 'Death', keywords: ['结束', '转变', '新生'],
      upright: '一个阶段的结束，必要的转变，放下过去',
      reversed: '抗拒改变，停滞不前，恐惧' },
    { id: 14, name: '节制', nameEn: 'Temperance', keywords: ['平衡', '调和', '耐心'],
      upright: '中庸之道，调和矛盾，耐心等待',
      reversed: '失去平衡，过度极端，急躁' },
    { id: 15, name: '恶魔', nameEn: 'The Devil', keywords: ['束缚', '欲望', '物质'],
      upright: '被欲望束缚，认清枷锁，面对阴暗面',
      reversed: '打破束缚，摆脱依赖，觉醒' },
    { id: 16, name: '塔', nameEn: 'The Tower', keywords: ['突变', '毁灭', '觉醒'],
      upright: '突如其来的改变，旧的崩塌，重建契机',
      reversed: '避免灾难，恐惧改变，延迟崩塌' },
    { id: 17, name: '星星', nameEn: 'The Star', keywords: ['希望', '治愈', '灵感'],
      upright: '希望之光，心灵治愈，美好的未来',
      reversed: '失去希望，悲观失望，断开连接' },
    { id: 18, name: '月亮', nameEn: 'The Moon', keywords: ['幻象', '直觉', '不安'],
      upright: '事情不明朗，相信直觉，面对恐惧',
      reversed: '真相显现，克服恐惧，释放焦虑' },
    { id: 19, name: '太阳', nameEn: 'The Sun', keywords: ['成功', '快乐', '活力'],
      upright: '阳光普照，成功喜悦，积极乐观',
      reversed: '暂时的阴霾，过度乐观，内在小孩' },
    { id: 20, name: '审判', nameEn: 'Judgement', keywords: ['重生', '觉醒', '召唤'],
      upright: '重要决定，灵魂觉醒，放下过去',
      reversed: '自我怀疑，拒绝召唤，逃避责任' },
    { id: 21, name: '世界', nameEn: 'The World', keywords: ['完成', '圆满', '成就'],
      upright: '圆满完成，达成目标，新的开始',
      reversed: '缺乏完成，寻求结束，延迟成功' }
  ],
  minor: {
    wands: [
      // 权杖牌组（火元素，代表行动、激情）
      { id: 'w01', name: '权杖一', keywords: ['新机会', '激情', '创造力'], upright: '新的开始，激情澎湃', reversed: '机会延迟，缺乏动力' },
      { id: 'w02', name: '权杖二', keywords: ['计划', '选择', '进展'], upright: '规划未来，做出选择', reversed: '犹豫不决，害怕未知' },
      { id: 'w03', name: '权杖三', keywords: ['扩展', '远见', '合作'], upright: '视野开阔，合作机会', reversed: '目光短浅，缺乏团队' },
      // ... 简化，实际应包含14张
    ],
    cups: [
      // 圣杯牌组（水元素，代表情感、关系）
      { id: 'c01', name: '圣杯一', keywords: ['爱情', '新感情', '直觉'], upright: '爱情的开始，情感充沛', reversed: '感情空虚，压抑情绪' },
      { id: 'c02', name: '圣杯二', keywords: ['连接', '合作', '吸引'], upright: '和谐关系，彼此吸引', reversed: '关系破裂，失衡' },
      // ... 简化
    ],
    swords: [
      // 宝剑牌组（风元素，代表思维、沟通）
      { id: 's01', name: '宝剑一', keywords: ['突破', '清晰', '决定'], upright: '突破思维，清晰决断', reversed: '混乱，决策失误' },
      // ... 简化
    ],
    pentacles: [
      // 金币牌组（土元素，代表物质、财富）
      { id: 'p01', name: '金币一', keywords: ['财富', '机会', '实质'], upright: '财富机会，实质收获', reversed: '财务损失，错失机会' },
      // ... 简化
    ]
  }
};

/**
 * 获取完整牌库
 */
exports.getCards = async (req, res) => {
  try {
    res.json({
      success: true,
      data: TAROT_CARDS,
      total: 78
    });
  } catch (error) {
    res.status(500).json({ success: false, message: '获取牌库失败' });
  }
};

/**
 * 每日一牌
 */
exports.getDaily = async (req, res) => {
  try {
    const today = new Date();
    const seed = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate();
    
    // 基于日期随机选牌
    const allCards = [...TAROT_CARDS.major];
    const cardIndex = seed % allCards.length;
    const isReversed = (seed % 7) === 0; // 约14%概率逆位
    
    const card = { ...allCards[cardIndex] };
    const position = isReversed ? 'reversed' : 'upright';
    
    res.json({
      success: true,
      data: {
        card: {
          name: card.name,
          nameEn: card.nameEn,
          keywords: card.keywords,
          position: isReversed ? '逆位' : '正位'
        },
        interpretation: card[position],
        question: '今天的能量提示是什么？',
        advice: isReversed 
          ? '今天可能需要多加注意，保持警觉' 
          : '今天适合积极行动，把握机会',
        disclaimer: '以上仅供娱乐参考，重要决策请以现实判断为准 ✨'
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: '获取每日一牌失败' });
  }
};

/**
 * 三牌阵占卜
 */
exports.threeCards = async (req, res) => {
  try {
    const { question } = req.body;
    
    // 随机抽取3张牌
    const allCards = [...TAROT_CARDS.major];
    const shuffled = allCards.sort(() => Math.random() - 0.5);
    const selected = shuffled.slice(0, 3);
    
    // 随机正逆位
    const cards = selected.map((card, index) => {
      const isReversed = Math.random() > 0.7;
      return {
        position: ['过去', '现在', '未来'][index],
        card: {
          name: card.name,
          nameEn: card.nameEn,
          keywords: card.keywords,
          position: isReversed ? '逆位' : '正位'
        },
        interpretation: isReversed ? card.reversed : card.upright
      };
    });
    
    res.json({
      success: true,
      data: {
        spreadType: '三牌阵（过去-现在-未来）',
        question: question || '综合运势',
        cards,
        summary: '根据牌面显示，你的过去对现在有重要影响，未来需要把握当下的机会。',
        disclaimer: '以上仅供娱乐参考，重要决策请以现实判断为准 ✨'
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: '占卜失败' });
  }
};

/**
 * AI解读
 */
exports.interpret = async (req, res) => {
  try {
    const { cards, question, spreadType, constellation, mbtiType } = req.body;
    
    // 构建AI解读Prompt
    const prompt = buildInterpretPrompt(cards, question, spreadType, constellation, mbtiType);
    
    // 这里应该调用AI API
    // const aiResponse = await callAI(prompt);
    
    // 模拟AI响应
    const interpretation = generateMockInterpretation(cards, question, spreadType);
    
    res.json({
      success: true,
      data: {
        question,
        spreadType,
        cards,
        interpretation,
        disclaimer: '以上仅供娱乐参考，重要决策请以现实判断为准 ✨'
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'AI解读失败' });
  }
};

/**
 * 构建AI解读Prompt
 */
function buildInterpretPrompt(cards, question, spreadType, constellation, mbtiType) {
  return `你是一位温柔、专业的塔罗解读师。请根据用户抽取的牌面进行解读。

【用户信息】
- 星座：${constellation || '未知'}
- MBTI：${mbtiType || '未知'}
- 问题：${question || '综合运势'}

【牌面信息】
- 牌阵类型：${spreadType}
${cards.map((c, i) => `- 第${i + 1}张牌：${c.card.name}（${c.card.position}）`).join('\n')}

【解读要求】
1. 语气温柔、不宿命、不恐吓
2. 结合用户星座和MBTI特点
3. 给出建设性的建议
4. 每张牌解读100字以内
5. 综合建议50字以内
6. 结尾必须加上：以上仅供娱乐参考，重要决策请以现实判断为准 ✨

请生成解读内容：`;
}

/**
 * 生成模拟解读（实际应调用AI API）
 */
function generateMockInterpretation(cards, question, spreadType) {
  return {
    cardReadings: cards.map(c => ({
      position: c.position,
      card: c.card.name,
      reading: `这张牌揭示了${c.position}的能量。${c.interpretation}。这是一个值得关注的信号，提醒你注意当下的发展方向。`
    })),
    overallReading: '整体来看，牌面呈现出积极的能量。过去的影响正在消退，现在是做出改变的好时机。未来充满可能性，关键在于把握当下。',
    advice: '保持开放心态，相信自己的判断。耐心等待时机，好事将近。',
    disclaimer: '以上仅供娱乐参考，重要决策请以现实判断为准 ✨'
  };
}

/**
 * 自定义牌阵
 */
exports.customSpread = async (req, res) => {
  try {
    const { spreadType, question, cardCount = 3 } = req.body;
    
    const allCards = [...TAROT_CARDS.major];
    const shuffled = allCards.sort(() => Math.random() - 0.5);
    const selected = shuffled.slice(0, cardCount);
    
    const cards = selected.map((card, index) => {
      const isReversed = Math.random() > 0.7;
      return {
        position: `第${index + 1}张`,
        card: {
          name: card.name,
          nameEn: card.nameEn,
          keywords: card.keywords,
          position: isReversed ? '逆位' : '正位'
        },
        interpretation: isReversed ? card.reversed : card.upright
      };
    });
    
    res.json({
      success: true,
      data: {
        spreadType,
        question,
        cards,
        disclaimer: '以上仅供娱乐参考，重要决策请以现实判断为准 ✨'
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: '占卜失败' });
  }
};
