import { useEffect, useState } from 'react'
import './Sidebar.css'

function Sidebar({ currentPage, setCurrentPage }) {
  // 全画面共通の時計（端末の現在時刻）
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])
  const timeText = now.toLocaleTimeString('ja-JP', {
    hour: '2-digit', minute: '2-digit', hour12: false,
  })

  return (
    <header className="sidebar">
      {/* ロゴ */}
      <div className="sidebar-logo">
        <div className="sidebar-logo-icon">✦</div>
        <div className="sidebar-logo-text">
          <h1>デスクPAL</h1>
          <p>机の上の、相棒。</p>
        </div>
      </div>

      {/* メインメニュー */}
      <nav className="sidebar-menu">
        <button
          type="button"
          className={currentPage === 'dashboard' ? 'sidebar-menu-item active' : 'sidebar-menu-item'}
          onClick={() => setCurrentPage('dashboard')}
        >
          <span className="sidebar-menu-icon">⌂</span>
          <span>ダッシュボード</span>
        </button>

        <button
          type="button"
          className={currentPage === 'voice' ? 'sidebar-menu-item active' : 'sidebar-menu-item'}
          onClick={() => setCurrentPage('voice')}
        >
          <span className="sidebar-menu-icon">●</span>
          <span>ボイス設定</span>
        </button>

        <button
          type="button"
          className={currentPage === 'skill' ? 'sidebar-menu-item active' : 'sidebar-menu-item'}
          onClick={() => setCurrentPage('skill')}
        >
          <span className="sidebar-menu-icon">↗</span>
          <span>
            連携ツール・Skill管理
          </span>
        </button>

        <button
          type="button"
          className={currentPage === 'log' ? 'sidebar-menu-item active' : 'sidebar-menu-item'}
          onClick={() => setCurrentPage('log')}
        >
          <span className="sidebar-menu-icon">▥</span>
          <span>データ・ログ確認</span>
        </button>
      </nav>

      {/* 接続状況・アカウント・設定 */}
      <div className="sidebar-status">
        <time className="sidebar-clock">{timeText}</time>
        <div className="sidebar-connection">
          <span className="sidebar-online-dot" />
          接続中
        </div>
        <button type="button" className="sidebar-menu-item" disabled aria-label="アカウント" title="アカウント">
          <span className="sidebar-menu-icon">👤</span>
        </button>
        <button type="button" className="sidebar-menu-item" disabled aria-label="設定" title="設定">
          <span className="sidebar-menu-icon">⚙</span>
        </button>
      </div>
    </header>
  )
}

export default Sidebar
