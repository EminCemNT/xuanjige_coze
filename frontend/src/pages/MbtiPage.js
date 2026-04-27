/**
 * MBTI测试页面
 */

import React, { useState } from 'react';
import axios from 'axios';

const QUESTIONS = [
  { id: 1, question: '在社交聚会中，你通常会？', options: ['主动和陌生人攀谈', '待在熟悉的朋友身边'] },
  { id: 2, question: '独处时，你通常会？', options: ['感到无聊，想要社交', '享受安静时光'] },
  { id: 3, question: '你更喜欢？', options: ['热闹的聚会', '小型亲密的聚会'] },
  { id: 4, question: '你更关注？', options: ['现实和具体的事物', '可能性和抽象概念'] },
  { id: 5, question: '你更相信？', options: ['经验和事实', '直觉和灵感'] },
  { id: 6, question: '阅读时，你更喜欢？', options: ['具体的故事和事实', '理论和抽象概念'] },
  { id: 7, question: '做决定时，你更看重？', options: ['逻辑和理性', '情感和价值观'] },
  { id: 8, question: '他人会形容你为？', options: ['理性的', '有同情心的'] },
  { id: 9, question: '你更容易被什么打动？', options: ['有力的论证', '感人的故事'] },
  { id: 10, question: '你更喜欢？', options: ['有计划地行事', '随机应变'] },
  { id: 11, question: '你的工作风格是？', options: ['提前完成', '最后期限前完成'] },
  { id: 12, question: '你更倾向于？', options: ['有明确结论', '保持开放选项'] }
];

const MBTI_DESCRIPTIONS = {
  'INTJ': { name: '建筑师', traits: ['独立', '果断', '战略思维'] },
  'INTP': { name: '逻辑学家', traits: ['分析', '创新', '好奇'] },
  'ENTJ': { name: '指挥官', traits: ['领导力', '自信', '决断'] },
  'ENTP': { name: '辩论家', traits: ['创新', '机智', '好辩'] },
  'INFJ': { name: '提倡者', traits: ['洞察力', '理想主义', '敏感'] },
  'INFP': { name: '调停者', traits: ['理想主义', '创意', '敏感'] },
  'ENFJ': { name: '主人公', traits: ['魅力', '同理心', '领导力'] },
  'ENFP': { name: '竞选者', traits: ['热情', '创意', '社交'] },
  'ISTJ': { name: '物流师', traits: ['可靠', '务实', '有条理'] },
  'ISFJ': { name: '守卫者', traits: ['忠诚', '可靠', '耐心'] },
  'ESTJ': { name: '总经理', traits: ['组织', '务实', '领导'] },
  'ESFJ': { name: '执政官', traits: ['社交', '关心他人', '合作'] },
  'ISTP': { name: '鉴赏家', traits: ['实用', '灵活', '分析'] },
  'ISFP': { name: '探险家', traits: ['艺术', '敏感', '灵活'] },
  'ESTP': { name: '企业家', traits: ['行动', '务实', '社交'] },
  'ESFP': { name: '表演者', traits: ['外向', '热情', '社交'] }
};

function MbtiPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleAnswer = async (answerIndex) => {
    const newAnswers = [...answers, answerIndex];
    setAnswers(newAnswers);

    if (currentQuestion < QUESTIONS.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      // 计算结果
      setLoading(true);
      try {
        const response = await axios.post('/api/mbti/submit', { answers: newAnswers });
        setResult(response.data.data);
      } catch (error) {
        console.error('提交失败:', error);
        // 本地计算结果
        const scores = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
        newAnswers.forEach((answer, index) => {
          const q = index;
          if (q < 3) answer === 0 ? scores.E++ : scores.I++;
          else if (q < 6) answer === 0 ? scores.S++ : scores.N++;
          else if (q < 9) answer === 0 ? scores.T++ : scores.F++;
          else answer === 0 ? scores.J++ : scores.P++;
        });
        const type = 
          (scores.E >= scores.I ? 'E' : 'I') +
          (scores.S >= scores.N ? 'S' : 'N') +
          (scores.T >= scores.F ? 'T' : 'F') +
          (scores.J >= scores.P ? 'J' : 'P');
        setResult({
          type,
          typeInfo: MBTI_DESCRIPTIONS[type] || { name: '神秘人格', traits: ['独特', '复杂'] },
          scores
        });
      }
      setLoading(false);
    }
  };

  const resetTest = () => {
    setCurrentQuestion(0);
    setAnswers([]);
    setResult(null);
  };

  if (loading) {
    return (
      <div className="mbti-page fade-in">
        <div className="loading">
          <div className="loading-spinner"></div>
          <p style={{ marginTop: '1rem', color: 'var(--text-secondary)' }}>正在计算结果...</p>
        </div>
      </div>
    );
  }

  if (result) {
    return (
      <div className="mbti-page fade-in">
        <div className="card result-card">
          <h3 style={{ color: 'var(--accent-color)', marginBottom: '0.5rem' }}>
            🎉 你的MBTI类型是
          </h3>
          <div className="mbti-type">{result.type}</div>
          <div className="mbti-name">{result.typeInfo.name}</div>
          
          <div className="traits-container">
            {result.typeInfo.traits.map((trait, index) => (
              <span key={index} className="trait-tag">{trait}</span>
            ))}
          </div>

          <div style={{ marginTop: '2rem' }}>
            <h4 style={{ color: 'var(--accent-color)', marginBottom: '1rem' }}>📊 维度分析</h4>
            {result.scores && (
              <div style={{ display: 'grid', gap: '0.75rem' }}>
                {['EI', 'SN', 'TF', 'JP'].map(dim => {
                  const [left, right] = dim.split('');
                  const leftScore = result.scores[left] || 0;
                  const rightScore = result.scores[right] || 0;
                  const total = leftScore + rightScore || 1;
                  const leftPercent = Math.round((leftScore / total) * 100);
                  
                  return (
                    <div key={dim}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                        <span>{left} {leftScore}</span>
                        <span>{right} {rightScore}</span>
                      </div>
                      <div style={{ 
                        height: '8px', 
                        background: 'var(--card-bg)', 
                        borderRadius: '4px',
                        overflow: 'hidden'
                      }}>
                        <div style={{
                          height: '100%',
                          width: `${leftPercent}%`,
                          background: 'var(--accent-color)',
                          borderRadius: '4px'
                        }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <button
            className="btn btn-primary"
            style={{ marginTop: '2rem', width: '100%' }}
            onClick={resetTest}
          >
            重新测试
          </button>
        </div>

        <div className="card" style={{ marginTop: '1rem' }}>
          <div className="card-title">🔒 深度报告</div>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
            解锁完整的职业建议、恋爱分析等内容
          </p>
          <button className="btn btn-primary" style={{ width: '100%' }}>
            ¥9.9 解锁完整报告
          </button>
        </div>
      </div>
    );
  }

  const progress = ((currentQuestion + 1) / QUESTIONS.length) * 100;

  return (
    <div className="mbti-page fade-in">
      <h2 style={{ textAlign: 'center', color: 'var(--accent-color)', marginBottom: '1.5rem' }}>
        🧠 MBTI性格测试
      </h2>

      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${progress}%` }} />
      </div>

      <div style={{ textAlign: 'center', marginBottom: '1rem', color: 'var(--text-secondary)' }}>
        {currentQuestion + 1} / {QUESTIONS.length}
      </div>

      <div className="card question-card">
        <div className="question-text">
          {QUESTIONS[currentQuestion].question}
        </div>

        <div className="options-container">
          {QUESTIONS[currentQuestion].options.map((option, index) => (
            <button
              key={index}
              className="option-btn"
              onClick={() => handleAnswer(index)}
            >
              {option}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default MbtiPage;
