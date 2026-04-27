/**
 * 星座运势页面
 */

import React, { useState, useEffect } from 'react';
import axios from 'axios';

const CONSTELLATIONS = [
  '白羊座', '金牛座', '双子座', '巨蟹座',
  '狮子座', '处女座', '天秤座', '天蝎座',
  '射手座', '摩羯座', '水瓶座', '双鱼座'
];

function HoroscopePage() {
  const [selectedSign, setSelectedSign] = useState('白羊座');
  const [horoscope, setHoroscope] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHoroscope();
  }, [selectedSign]);

  const fetchHoroscope = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`/api/horoscope/daily/${selectedSign}`);
      setHoroscope(response.data.data);
      setLoading(false);
    } catch (error) {
      console.error('获取运势失败:', error);
      // 使用模拟数据
      setHoroscope({
        constellation: { name: selectedSign },
        date: new Date().toISOString().split('T')[0],
        scores: { overall: 78, love: 75, career: 82, wealth: 68, health: 85 },
        readings: {
          overall: '今天整体运势不错，适合处理重要事务',
          love: '感情运势平稳，需要更多沟通',
          career: '事业运势上升，把握机会',
          wealth: '财运平稳，注意理性消费',
          health: '精力充沛，适合运动'
        },
        luckyColor: '金色',
        luckyNumber: 6,
        luckyDirection: '东南'
      });
      setLoading(false);
    }
  };

  return (
    <div className="horoscope-page fade-in">
      <h2 style={{ textAlign: 'center', color: 'var(--accent-color)', marginBottom: '1.5rem' }}>
        ⭐ 今日星座运势
      </h2>

      <div className="constellation-selector">
        {CONSTELLATIONS.map((sign) => (
          <button
            key={sign}
            className={`constellation-btn ${selectedSign === sign ? 'active' : ''}`}
            onClick={() => setSelectedSign(sign)}
          >
            {sign}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="loading">
          <div className="loading-spinner"></div>
        </div>
      ) : (
        <div className="card">
          <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
            <h3 style={{ color: 'var(--accent-color)', fontSize: '1.5rem' }}>
              {horoscope.constellation.name}
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              {horoscope.date}
            </p>
          </div>

          <div className="scores-grid">
            <div className="score-item">
              <div className="score-label">综合</div>
              <div className="score-value">{horoscope.scores.overall}</div>
            </div>
            <div className="score-item">
              <div className="score-label">爱情</div>
              <div className="score-value">{horoscope.scores.love}</div>
            </div>
            <div className="score-item">
              <div className="score-label">事业</div>
              <div className="score-value">{horoscope.scores.career}</div>
            </div>
            <div className="score-item">
              <div className="score-label">财运</div>
              <div className="score-value">{horoscope.scores.wealth}</div>
            </div>
          </div>

          <div style={{ marginTop: '1.5rem' }}>
            <h4 style={{ color: 'var(--accent-color)', marginBottom: '0.5rem' }}>💡 今日解读</h4>
            <p style={{ color: 'var(--text-color)', lineHeight: '1.8' }}>
              {horoscope.readings.overall}
            </p>
          </div>

          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(3, 1fr)', 
            gap: '1rem',
            marginTop: '1.5rem',
            padding: '1rem',
            background: 'var(--card-bg)',
            borderRadius: '8px'
          }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>幸运色</div>
              <div style={{ color: 'var(--accent-color)', fontWeight: 'bold' }}>
                {horoscope.luckyColor}
              </div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>幸运数字</div>
              <div style={{ color: 'var(--accent-color)', fontWeight: 'bold' }}>
                {horoscope.luckyNumber}
              </div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>幸运方位</div>
              <div style={{ color: 'var(--accent-color)', fontWeight: 'bold' }}>
                {horoscope.luckyDirection}
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="card" style={{ marginTop: '1rem' }}>
        <div className="card-title">🔍 星座配对</div>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
          查看两个星座的配对指数
        </p>
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
          <select style={{
            flex: 1,
            padding: '0.75rem',
            borderRadius: '8px',
            background: 'var(--card-bg)',
            border: '1px solid var(--border-color)',
            color: 'var(--text-color)'
          }}>
            {CONSTELLATIONS.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
          <span style={{ alignSelf: 'center' }}>VS</span>
          <select style={{
            flex: 1,
            padding: '0.75rem',
            borderRadius: '8px',
            background: 'var(--card-bg)',
            border: '1px solid var(--border-color)',
            color: 'var(--text-color)'
          }}>
            {CONSTELLATIONS.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <button className="btn btn-primary" style={{ width: '100%' }}>
          查看配对
        </button>
      </div>
    </div>
  );
}

export default HoroscopePage;
