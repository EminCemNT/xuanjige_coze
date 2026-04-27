/**
 * 首页
 */

import React from 'react';
import { Link } from 'react-router-dom';

function HomePage() {
  const features = [
    {
      icon: '📅',
      title: '每日黄历',
      desc: '查看今日宜忌、吉时吉方',
      link: '/huangli'
    },
    {
      icon: '⭐',
      title: '星座运势',
      desc: '12星座日运周运月运',
      link: '/horoscope'
    },
    {
      icon: '🎴',
      title: '塔罗占卜',
      desc: 'AI智能解读牌面',
      link: '/tarot'
    },
    {
      icon: '🧠',
      title: 'MBTI测试',
      desc: '探索你的内在人格',
      link: '/mbti'
    }
  ];

  return (
    <div className="home-page fade-in">
      <div className="home-hero">
        <h1 className="home-title">✨ 玄玑阁</h1>
        <p className="home-subtitle">每天5分钟，读懂今天的自己</p>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
          东方玄学文化 × 现代心理 × AI个性化
        </p>
        <Link to="/huangli" className="btn btn-primary">
          开始探索 →
        </Link>
      </div>

      <div className="home-features">
        {features.map((feature, index) => (
          <Link to={feature.link} key={index} className="card feature-card">
            <div className="feature-icon">{feature.icon}</div>
            <div className="feature-title">{feature.title}</div>
            <div className="feature-desc">{feature.desc}</div>
          </Link>
        ))}
      </div>

      <div className="card" style={{ marginTop: '2rem', textAlign: 'center' }}>
        <h3 style={{ color: 'var(--accent-color)', marginBottom: '1rem' }}>🌟 今日提示</h3>
        <p style={{ color: 'var(--text-secondary)' }}>
          保持积极心态，相信自己的判断。<br/>
          每一天都是新的开始，把握好当下。
        </p>
      </div>
    </div>
  );
}

export default HomePage;
