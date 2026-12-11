
import { useState } from 'react'
import Dashboard from './pages/01-Dashboard.jsx'
import Voice from './pages/02-Voice.jsx'
import Skill from './pages/03-Skill.jsx'
import Log from './pages/04-Log.jsx'
import Sidebar from './components/Sidebar.jsx'

function App() {

  // 現在表示している画面
  const [currentPage, setCurrentPage] = useState('dashboard')

  // 01 ダッシュボード
  if (currentPage === 'dashboard') {
    return (
      <Dashboard
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
    )
  }

  // 02 ボイス設定
  if (currentPage === 'voice') {
    return (
      <Voice
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
    )
  }

  // 03 連携ツール・Skill管理
  if (currentPage === 'skill') {
    return (
      <Skill
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
    )
  }

  // 04 データ・ログ確認
  if (currentPage === 'log') {
    return (
      <Log
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
    )
  }

  // 未実装の画面
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
        background: '#101827',
        color: '#ffffff',
      }}
    >
      <Sidebar
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />

      <main
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '16px',
          padding: '24px',
        }}
      >
        <h1>現在準備中</h1>
        <p>( ･﹃･ )</p>

        <button
          type="button"
          onClick={() => setCurrentPage('dashboard')}
          style={{
            padding: '12px 24px',
            border: 'none',
            borderRadius: '10px',
            background: '#d57e9f',
            color: '#ffffff',
            cursor: 'pointer',
          }}
        >
          ダッシュボードに戻る
        </button>
      </main>
    </div>
  )
}

export default App
