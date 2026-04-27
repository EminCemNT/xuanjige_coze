/**
 * 黄历页面
 */

import React, { useState, useEffect } from 'react';
import axios from 'axios';

function HuangliPage() {
  const [huangli, setHuangli] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHuangli();
  }, []);

  const fetchHuangli = async () => {
    try {
      const response = await axios.get('/api/huangli/today');
      setHuangli(response.data.data);
      setLoading(false);
    } catch (error) {
      console.error('获取黄历失败:', error);
      // 使用模拟数据
      setHuangli({
        date: new Date().toISOString().split('T')[0],
        year: new Date().getFullYear(),
        month: new Date().getMonth() + 1,
        day: new Date().getDate(),
        weekday: ['日', '一', '二', '三', '四', '五', '六'][new Date().getDay()],
        lunarDate: '四月初六',
        ganzhiYear: '丙午年',
        yi: ['祈福', '开业', '签约', '出行', '搬家'],
        ji: ['动土', '嫁娶', '安葬'],
        jishi: ['巳时(9-11点)', '未时(13-15点)', '酉时(17-19点)'],
        luckyDirection: '东南',
        luckyColor: '金色',
        luckyNumber: 6
      });
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  return (
    <div className="huangli-page fade-in">
      <div className="card huangli-card">
        <div className="huangli-date">
          {huangli.year}年{huangli.month}月{huangli.day}日 星期{huangli.weekday}
        </div>
        <div className="huangli-lunar">
          农历 {huangli.lunarDate} · {huangli.ganzhiYear}
        </div>

        <div className="yiji-container">
          <div className="yi-box">
            <div className="yi-title">宜</div>
            <div className="yi-items">
              {huangli.yi.map((item, index) => (
                <span key={index} className="yi-item">{item}</span>
              ))}
            </div>
          </div>
          <div className="ji-box">
            <div className="ji-title">忌</div>
            <div className="ji-items">
              {huangli.ji.map((item, index) => (
                <span key={index} className="ji-item">{item}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="card-title" style={{ marginBottom: '1rem' }}>
          ⏰ 吉时
        </div>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
          {huangli.jishi.map((time, index) => (
            <span key={index} className="trait-tag">{time}</span>
          ))}
        </div>

        <div className="lucky-info">
          <div className="lucky-item">
            <div className="lucky-label">吉方</div>
            <div className="lucky-value">{huangli.luckyDirection}</div>
          </div>
          <div className="lucky-item">
            <div className="lucky-label">吉色</div>
            <div className="lucky-value">{huangli.luckyColor}</div>
          </div>
          <div className="lucky-item">
            <div className="lucky-label">幸运数字</div>
            <div className="lucky-value">{huangli.luckyNumber}</div>
          </div>
        </div>
      </div>

      <div className="card" style={{ marginTop: '1rem' }}>
        <div className="card-title">📅 择吉查询</div>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
          选择事项类型，查询近期吉日
        </p>
        <select style={{
          width: '100%',
          padding: '0.75rem',
          borderRadius: '8px',
          background: 'var(--card-bg)',
          border: '1px solid var(--border-color)',
          color: 'var(--text-color)',
          marginBottom: '1rem'
        }}>
          <option value="">请选择事项</option>
          <option value="嫁娶">嫁娶</option>
          <option value="开业">开业</option>
          <option value="出行">出行</option>
          <option value="搬家">搬家</option>
          <option value="签约">签约</option>
        </select>
        <button className="btn btn-primary" style={{ width: '100%' }}>
          查询吉日
        </button>
      </div>
    </div>
  );
}

export default HuangliPage;
