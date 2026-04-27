/**
 * 玄玑阁前端应用
 * 主入口文件
 */

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './App.css';

// 页面组件
import HomePage from './pages/HomePage';
import HuangliPage from './pages/HuangliPage';
import HoroscopePage from './pages/HoroscopePage';
import TarotPage from './pages/TarotPage';
import MbtiPage from './pages/MbtiPage';

// 底部免责声明组件
function Disclaimer() {
  return (
    <div className="disclaimer">
      本平台所有内容仅供娱乐参考，不作为决策依据。理性看待，相信科学。✨
    </div>
  );
}

// 导航组件
function Navigation() {
  return (
    <nav className="main-nav">
      <Link to="/" className="nav-logo">
        <span className="logo-icon">☯</span>
        <span className="logo-text">玄玑阁</span>
      </Link>
      <div className="nav-links">
        <Link to="/huangli" className="nav-link">📅 黄历</Link>
        <Link to="/horoscope" className="nav-link">⭐ 星座</Link>
        <Link to="/tarot" className="nav-link">🎴 塔罗</Link>
        <Link to="/mbti" className="nav-link">🧠 MBTI</Link>
      </div>
    </nav>
  );
}

function App() {
  return (
    <Router>
      <div className="app">
        <Navigation />
        
        <main className="main-content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/huangli" element={<HuangliPage />} />
            <Route path="/horoscope" element={<HoroscopePage />} />
            <Route path="/tarot" element={<TarotPage />} />
            <Route path="/mbti" element={<MbtiPage />} />
          </Routes>
        </main>
        
        <footer className="footer">
          <Disclaimer />
          <p className="copyright">© 2026 玄玑阁 · 仅供娱乐参考</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
