/**
 * 塔罗占卜页面
 */

import React, { useState } from 'react';
import axios from 'axios';

const TAROT_CARDS = [
  { name: '愚者', meaning: '新的开始，勇敢迈出' },
  { name: '魔术师', meaning: '有能力实现目标' },
  { name: '女祭司', meaning: '倾听内心声音' },
  { name: '女皇', meaning: '丰收与富足' },
  { name: '皇帝', meaning: '权威与领导' },
  { name: '教皇', meaning: '遵循传统' },
  { name: '恋人', meaning: '爱情与选择' },
  { name: '战车', meaning: '胜利与决心' },
  { name: '力量', meaning: '内在力量' },
  { name: '隐士', meaning: '内省沉思' },
  { name: '命运之轮', meaning: '时来运转' },
  { name: '正义', meaning: '公正裁决' },
  { name: '倒吊人', meaning: '换个角度' },
  { name: '死神', meaning: '结束与转变' },
  { name: '节制', meaning: '中庸之道' },
  { name: '恶魔', meaning: '欲望与束缚' },
  { name: '塔', meaning: '突变与重建' },
  { name: '星星', meaning: '希望与治愈' },
  { name: '月亮', meaning: '直觉与幻象' },
  { name: '太阳', meaning: '成功与喜悦' },
  { name: '审判', meaning: '觉醒与重生' },
  { name: '世界', meaning: '圆满完成' }
];

function TarotPage() {
  const [spreadType, setSpreadType] = useState('daily');
  const [cards, setCards] = useState([]);
  const [revealed, setRevealed] = useState([]);
  const [interpretation, setInterpretation] = useState(null);
  const [loading, setLoading] = useState(false);

  const drawCards = async () => {
    setLoading(true);
    setCards([]);
    setRevealed([]);
    setInterpretation(null);

    try {
      let response;
      if (spreadType === 'daily') {
        response = await axios.get('/api/tarot/daily');
        setCards([response.data.data.card]);
        setRevealed([true]);
        setInterpretation(response.data.data);
      } else {
        response = await axios.post('/api/tarot/three-cards', {
          question: '综合运势'
        });
        setCards(response.data.data.cards.map(c => c.card));
        setRevealed([false, false, false]);
      }
      setLoading(false);
    } catch (error) {
      console.error('占卜失败:', error);
      // 使用模拟数据
      if (spreadType === 'daily') {
        const randomCard = TAROT_CARDS[Math.floor(Math.random() * TAROT_CARDS.length)];
        setCards([randomCard]);
        setRevealed([true]);
        setInterpretation({
          card: randomCard,
          interpretation: randomCard.meaning,
          advice: '今天适合积极行动，把握机会'
        });
      } else {
        const selected = [];
        for (let i = 0; i < 3; i++) {
          selected.push(TAROT_CARDS[Math.floor(Math.random() * TAROT_CARDS.length)]);
        }
        setCards(selected);
        setRevealed([false, false, false]);
      }
      setLoading(false);
    }
  };

  const revealCard = (index) => {
    const newRevealed = [...revealed];
    newRevealed[index] = true;
    setRevealed(newRevealed);

    // 如果所有牌都翻开了，获取解读
    if (newRevealed.every(r => r)) {
      setInterpretation({
        summary: '根据牌面显示，过去的影响正在消退，现在是做出改变的好时机，未来充满可能性。',
        advice: '保持开放心态，相信自己的判断。耐心等待时机，好事将近。'
      });
    }
  };

  return (
    <div className="tarot-page fade-in">
      <h2 style={{ color: 'var(--accent-color)', marginBottom: '1.5rem' }}>
        🎴 AI塔罗占卜
      </h2>

      <div className="tarot-spread-selector">
        <button
          className={`spread-btn ${spreadType === 'daily' ? 'active' : ''}`}
          onClick={() => { setSpreadType('daily'); setCards([]); }}
        >
          <div style={{ fontSize: '1.5rem' }}>🎴</div>
          <div>每日一牌</div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>免费</div>
        </button>
        <button
          className={`spread-btn ${spreadType === 'three' ? 'active' : ''}`}
          onClick={() => { setSpreadType('three'); setCards([]); }}
        >
          <div style={{ fontSize: '1.5rem' }}>🎴🎴🎴</div>
          <div>三牌阵</div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>过去·现在·未来</div>
        </button>
      </div>

      {cards.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
          <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🎴</div>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
            静心冥想，然后点击下方按钮开始占卜
          </p>
          <button 
            className="btn btn-primary"
            onClick={drawCards}
            disabled={loading}
          >
            {loading ? '正在洗牌...' : '开始占卜'}
          </button>
        </div>
      ) : (
        <>
          <div className="cards-display">
            {cards.map((card, index) => (
              <div
                key={index}
                className={`tarot-card ${revealed[index] ? 'revealed' : ''}`}
                onClick={() => !revealed[index] && revealCard(index)}
              >
                {revealed[index] ? (
                  <div className="card-name">{card.name}</div>
                ) : (
                  <div style={{ fontSize: '2rem' }}>?</div>
                )}
              </div>
            ))}
          </div>

          {spreadType === 'three' && !revealed.every(r => r) && (
            <p style={{ color: 'var(--text-secondary)' }}>
              点击牌面翻开
            </p>
          )}

          {interpretation && (
            <div className="card" style={{ marginTop: '1.5rem', textAlign: 'left' }}>
              <div className="card-title">✨ AI解读</div>
              
              {interpretation.card && (
                <p style={{ color: 'var(--text-color)', lineHeight: '1.8' }}>
                  <strong>{interpretation.card.name}</strong>：{interpretation.interpretation}
                </p>
              )}
              
              {interpretation.summary && (
                <p style={{ color: 'var(--text-color)', lineHeight: '1.8' }}>
                  {interpretation.summary}
                </p>
              )}

              <div style={{ 
                marginTop: '1rem', 
                padding: '1rem', 
                background: 'rgba(212, 175, 55, 0.1)',
                borderRadius: '8px'
              }}>
                <strong style={{ color: 'var(--accent-color)' }}>📌 建议：</strong>
                <span style={{ color: 'var(--text-color)' }}>{interpretation.advice}</span>
              </div>

              <button 
                className="btn btn-secondary" 
                style={{ marginTop: '1rem', width: '100%' }}
                onClick={() => setCards([])}
              >
                重新占卜
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default TarotPage;
