
import { useState } from 'react'
import Sidebar from '../components/Sidebar.jsx'
import './04-Log.css'

// ========================================
// ログの仮データ
// ========================================

const logs = [
  { id: 1, time: '16:42', type: 'センサー', text: '着席を検知しました' },
  { id: 2, time: '16:30', type: 'AI介入', text: '休憩を提案しました' },
  { id: 3, time: '15:48', type: 'システム', text: '集中モードを開始しました' },
  { id: 4, time: '15:20', type: 'センサー', text: '離席を検知しました' },
  { id: 5, time: '14:55', type: 'AI介入', text: '通知を保留しました' },
  { id: 6, time: '14:10', type: 'センサー', text: '集中状態を検知しました' },
  { id: 7, time: '13:40', type: 'AI介入', text: '予定を通知しました' },
  { id: 8, time: '13:00', type: 'システム', text: '作業を再開しました' },
  { id: 9, time: '12:00', type: 'システム', text: '休憩を開始しました' },
  { id: 10, time: '11:05', type: 'AI介入', text: '予定を通知しました' },
  { id: 11, time: '10:20', type: 'AI介入', text: '休憩を提案しました' },
  { id: 12, time: '09:00', type: 'システム', text: '作業を開始しました' },
]

// ========================================
// グラフの仮データ
// ========================================

const graphData = {
  day: {
    labels: ['9時', '10時', '11時', '12時', '13時', '14時', '15時', '16時'],
    values: [45, 75, 85, 30, 65, 90, 70, 80],
  },
  week: {
    labels: ['月', '火', '水', '木', '金', '土', '日'],
    values: [65, 80, 70, 85, 75, 55, 60],
  },
  month: {
    labels: ['第1週', '第2週', '第3週', '第4週'],
    values: [60, 75, 70, 85],
  },
}

// ========================================
// 集中度グラフ
// ========================================

function FocusGraph({ period }) {

  const data = graphData[period]

  const points = data.values.map((value, i) => {
    const x = 50 + i * (420 / (data.values.length - 1))
    const y = 210 - value * 1.9

    return `${x},${y}`
  }).join(' ')

  return (
    <svg
      className="log-graph"
      viewBox="0 0 500 250"
      role="img"
      aria-label="集中度の推移グラフ"
    >
      {/* 横線と目盛り */}
      {[0, 25, 50, 75, 100].map(value => (
        <g key={value}>
          <line
            x1="50"
            y1={210 - value * 1.9}
            x2="470"
            y2={210 - value * 1.9}
            stroke="#354054"
            strokeDasharray="4 4"
          />

          <text
            x="40"
            y={214 - value * 1.9}
            textAnchor="end"
            fill="#aeb8ca"
            fontSize="12"
          >
            {value}%
          </text>
        </g>
      ))}

      {/* 集中度の折れ線 */}
      <polyline
        points={points}
        fill="none"
        stroke="#d57e9f"
        strokeWidth="3"
        strokeLinejoin="round"
        strokeLinecap="round"
      />

      {/* グラフの点 */}
      {data.values.map((value, i) => (
        <circle
          key={i}
          cx={50 + i * (420 / (data.values.length - 1))}
          cy={210 - value * 1.9}
          r="4"
          fill="#d57e9f"
        >
          <title>{data.labels[i]}：{value}%</title>
        </circle>
      ))}

      {/* 横軸のラベル */}
      {data.labels.map((label, i) => (
        <text
          key={label}
          x={50 + i * (420 / (data.labels.length - 1))}
          y="235"
          textAnchor="middle"
          fill="#aeb8ca"
          fontSize="12"
        >
          {label}
        </text>
      ))}
    </svg>
  )
}

// ========================================
// データ・ログ確認画面
// ========================================

function Log({ currentPage, setCurrentPage }) {

  // グラフの表示期間
  const [period, setPeriod] = useState('day')

  // ログの絞り込み条件
  const [type, setType] = useState('all')
  const [time, setTime] = useState('all')
  const [search, setSearch] = useState('')

  // 条件に一致するログを取得
  const filteredLogs = logs.filter(log => {

    const typeMatch =
      type === 'all' || log.type === type

    const timeMatch =
      time === 'all' ||
      (time === 'am' && log.time < '12:00') ||
      (time === 'pm' && log.time >= '12:00')

    const keyword = search.trim().toLowerCase()

    const searchMatch =
      `${log.time} ${log.type} ${log.text}`
        .toLowerCase()
        .includes(keyword)

    return typeMatch && timeMatch && searchMatch
  })

  // ========================================
  // CSVダウンロード
  // ========================================

  function downloadCSV() {

    const rows = [
      ['時刻', '種類', '内容'],
      ...filteredLogs.map(log => [
        log.time,
        log.type,
        log.text,
      ]),
    ]

    const csv = rows.map(row =>
      row.map(value =>
        `"${String(value).replace(/"/g, '""')}"`
      ).join(',')
    ).join('\r\n')

    // Excelでの文字化けを防ぐ
    const blob = new Blob(
      ['\uFEFF', csv],
      { type: 'text/csv;charset=utf-8;' }
    )

    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')

    link.href = url
    link.download = 'deskpal-logs.csv'

    document.body.appendChild(link)
    link.click()
    link.remove()

    URL.revokeObjectURL(url)
  }

  return (
    <div className="log-page">

      {/* 共通ナビゲーション */}
      <Sidebar
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />

      <main className="log-main">

        {/* ページタイトル */}
        <header className="log-header">
          <span className="log-header-icon">▥</span>

          <div>
            <h1>データ・ログ確認</h1>
          </div>
        </header>

        <div className="log-grid">

          {/* 左側のエリア */}
          <div className="log-left">

            {/* 作業時間の集計 */}
            <section className="log-panel">

              <h2>今日の作業状況</h2>

              <div className="log-stats">

                <div className="log-stat">
                  <p>作業時間</p>
                  <strong>6<span>時間</span>42<span>分</span></strong>
                </div>

                <div className="log-stat">
                  <p>集中時間</p>
                  <strong>4<span>時間</span>58<span>分</span></strong>
                </div>

                <div className="log-stat">
                  <p>休憩時間</p>
                  <strong>1<span>時間</span>44<span>分</span></strong>
                </div>

              </div>

              <div className="log-ratio">
                <span>集中時間の割合</span>
                <strong>74%</strong>
              </div>

              <div className="log-progress">
                <div style={{ width: '74%' }} />
              </div>

            </section>

            {/* 集中度グラフ */}
            <section className="log-panel log-graph-panel">

              <div className="log-panel-header">

                <h2>集中度の推移</h2>

                <div className="log-period">

                  <button
                    className={period === 'day' ? 'active' : ''}
                    onClick={() => setPeriod('day')}
                  >
                    日別
                  </button>

                  <button
                    className={period === 'week' ? 'active' : ''}
                    onClick={() => setPeriod('week')}
                  >
                    週別
                  </button>

                  <button
                    className={period === 'month' ? 'active' : ''}
                    onClick={() => setPeriod('month')}
                  >
                    月別
                  </button>

                </div>
              </div>

              <FocusGraph period={period} />

              <div className="log-graph-caption">
                <span />
                集中度
              </div>

            </section>

          </div>

          {/* 右側のログ一覧 */}
          <section className="log-panel log-list-panel">

            <div className="log-panel-header">

              <h2>ログ一覧</h2>

              <button
                className="log-export"
                onClick={downloadCSV}
                disabled={filteredLogs.length === 0}
              >
                ↓ CSV出力
              </button>

            </div>

            {/* 検索・絞り込み */}
            <div className="log-filters">

              <select
                aria-label="ログの種類"
                value={type}
                onChange={e => setType(e.target.value)}
              >
                <option value="all">すべての種類</option>
                <option value="AI介入">AI介入</option>
                <option value="センサー">センサー</option>
                <option value="システム">システム</option>
              </select>

              <select
                aria-label="時間帯"
                value={time}
                onChange={e => setTime(e.target.value)}
              >
                <option value="all">すべての時間</option>
                <option value="am">午前</option>
                <option value="pm">午後</option>
              </select>

              <input
                type="search"
                aria-label="ログ検索"
                placeholder="キーワード検索"
                value={search}
                onChange={e => setSearch(e.target.value)}
              />

            </div>

            <div className="log-count">
              {filteredLogs.length}件のログ
            </div>

            {/* ログテーブル */}
            <div className="log-table-wrap">

              <table className="log-table">

                <thead>
                  <tr>
                    <th>時刻</th>
                    <th>種類</th>
                    <th>内容</th>
                  </tr>
                </thead>

                <tbody>

                  {filteredLogs.map(log => (
                    <tr key={log.id}>

                      <td>{log.time}</td>

                      <td>
                        <span className={
                          'log-type ' +
                          (log.type === 'AI介入'
                            ? 'ai'
                            : log.type === 'センサー'
                              ? 'sensor'
                              : 'system')
                        }>
                          {log.type}
                        </span>
                      </td>

                      <td>{log.text}</td>

                    </tr>
                  ))}

                  {filteredLogs.length === 0 && (
                    <tr>
                      <td colSpan="3" className="log-empty">
                        該当するログがありません。
                      </td>
                    </tr>
                  )}

                </tbody>

              </table>

            </div>

            <div className="log-footer">
              表示件数：{filteredLogs.length} / {logs.length}件
            </div>

          </section>

        </div>

      </main>

    </div>
  )
}

export default Log
