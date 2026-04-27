/**
 * AI控制器
 * 提供AI解读服务
 */

// 如果有OpenAI API，取消注释以下代码
// const { OpenAI } = require('openai');

/**
 * AI聊天接口
 */
exports.chat = async (req, res) => {
  try {
    const { question, userContext } = req.body;
    
    if (!question) {
      return res.status(400).json({ 
        success: false, 
        message: '请输入问题' 
      });
    }
    
    // 构建系统提示
    const systemPrompt = buildSystemPrompt(userContext);
    
    // 这里应该调用实际的AI API
    // const response = await callOpenAI(systemPrompt, question);
    
    // 模拟AI响应
    const response = generateMockResponse(question, userContext);
    
    res.json({
      success: true,
      data: {
        answer: response,
        disclaimer: '以上仅供娱乐参考，重要决策请以现实判断为准 ✨'
      }
    });
  } catch (error) {
    console.error('AI聊天失败:', error);
    res.status(500).json({ success: false, message: 'AI服务暂时不可用' });
  }
};

/**
 * AI塔罗解读
 */
exports.tarotInterpret = async (req, res) => {
  try {
    const { cards, question, spreadType, userContext } = req.body;
    
    // 构建解读Prompt
    const prompt = buildTarotPrompt(cards, question, spreadType, userContext);
    
    // 模拟AI解读
    const interpretation = generateTarotInterpretation(cards, question, spreadType);
    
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
    console.error('塔罗解读失败:', error);
    res.status(500).json({ success: false, message: '解读服务暂时不可用' });
  }
};

/**
 * 构建系统提示
 */
function buildSystemPrompt(userContext) {
  let prompt = `你是玄玑阁的AI顾问，一位温柔、理性的心理陪伴师。

【回答要求】
1. 语气温柔、像朋友聊天
2. 给出建设性建议，不做预言
3. 字数控制在150字以内
4. 结尾必须加上：以上仅供娱乐参考，重要决策请以现实判断为准 ✨`;

  if (userContext) {
    if (userContext.constellation) {
      prompt += `\n\n【用户星座】${userContext.constellation}`;
    }
    if (userContext.mbtiType) {
      prompt += `\n【用户MBTI】${userContext.mbtiType}`;
    }
  }

  return prompt;
}

/**
 * 构建塔罗解读Prompt
 */
function buildTarotPrompt(cards, question, spreadType, userContext) {
  return `你是一位温柔、专业的塔罗解读师。请根据用户抽取的牌面进行解读。

【用户信息】
- 星座：${userContext?.constellation || '未知'}
- MBTI：${userContext?.mbtiType || '未知'}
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
 * 生成模拟响应
 */
function generateMockResponse(question, userContext) {
  const responses = [
    '根据你目前的情况，建议保持耐心，事情正在往好的方向发展。这段时间适合反思和规划，不要急于做重大决定。相信自己的判断，给自己一些时间。',
    '看起来你正在经历一些变化。这其实是成长的机会，虽然可能会有些不适，但最终会带来积极的结果。建议保持开放心态，接纳新的可能性。',
    '当下的能量提醒你要关注自己的内心需求。适当放慢脚步，给自己一些空间。有时候，最好的答案来自于内心的平静。',
    '你所关心的事情正在发展中，需要更多耐心。建议专注于自己能控制的部分，其他的交给时间。保持积极的心态，好事将近。'
  ];
  
  return responses[Math.floor(Math.random() * responses.length)] + 
    '\n\n以上仅供娱乐参考，重要决策请以现实判断为准 ✨';
}

/**
 * 生成塔罗解读
 */
function generateTarotInterpretation(cards, question, spreadType) {
  const cardReadings = cards.map(c => ({
    position: c.position,
    card: c.card.name,
    reading: `${c.card.name}${c.card.position === '正位' ? '正位出现' : '逆位出现'}，${c.interpretation}。这个位置的能量提醒你要关注${c.position.toLowerCase()}的影响。`
  }));
  
  const overallReadings = [
    '整体来看，牌面呈现出积极的能量。过去的影响正在消退，现在是做出改变的好时机。',
    '从牌面来看，你正处于转变期。过去积累的经验将在现在发挥作用，未来充满可能性。',
    '牌面显示，你拥有克服困难的力量。保持信心，相信自己的直觉，一切都会好起来的。'
  ];
  
  return {
    cardReadings,
    overallReading: overallReadings[Math.floor(Math.random() * overallReadings.length)],
    advice: '保持开放心态，相信自己的判断。耐心等待时机，好事将近。',
    disclaimer: '以上仅供娱乐参考，重要决策请以现实判断为准 ✨'
  };
}

/**
 * 调用OpenAI API（需要配置API Key）
 */
async function callOpenAI(systemPrompt, userMessage) {
  // 如果要使用OpenAI，取消注释以下代码并配置API Key
  /*
  const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
  });

  const response = await openai.chat.completions.create({
    model: process.env.OPENAI_MODEL || 'gpt-3.5-turbo',
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userMessage }
    ],
    max_tokens: 500,
    temperature: 0.7
  });

  return response.choices[0].message.content;
  */
  
  // 当前返回模拟数据
  return generateMockResponse(userMessage, null);
}
