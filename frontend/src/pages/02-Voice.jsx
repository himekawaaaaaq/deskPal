
import { useState } from 'react'
import Sidebar from '../components/Sidebar.jsx'
import './02-Voice.css'

function Voice({ currentPage, setCurrentPage }) {
  // VOICEVOXの接続状態（現在は画面表示用の仮データ）
  const [engineConnected] = useState(true)

  // 話す速さ
  const [speed, setSpeed] = useState(1.0)

  // 音量
  const [volume, setVolume] = useState(50)

  // 登録されている定型文
  const [phrases, setPhrases] = useState([
    'おはようございます',
    '少し休憩しませんか？',
    'お疲れさまでした',
  ])

  // 新しく入力する定型文
  const [newPhrase, setNewPhrase] = useState('')

  // 削除確認中の定型文の番号（null は閉じた状態）
  const [deleteIndex, setDeleteIndex] = useState(null)

  // 定型文を追加する処理
  const addPhrase = () => {
    const trimmedPhrase = newPhrase.trim()

    // 空白だけの場合は追加しない
    if (trimmedPhrase === '') return

    setPhrases((currentPhrases) => [
      ...currentPhrases,
      trimmedPhrase,
    ])

    // 追加後は入力欄を空にする
    setNewPhrase('')
  }

  // Enterキーでも定型文を追加できるようにする
  const handlePhraseKeyDown = (event) => {
    if (event.key === 'Enter') {
      event.preventDefault()
      addPhrase()
    }
  }

  // 指定した定型文を削除する処理
  const deletePhrase = (targetIndex) => {
    setPhrases((currentPhrases) =>
      currentPhrases.filter(
        (_, index) => index !== targetIndex
      )
    )
  }

  return (
    <div className="voice-page">
      {/* 共通上部ナビゲーション */}
      <Sidebar
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />

      <main className="voice-main">
        {/* ヘッダー */}
        <header className="voice-header">
          <div>
            <p className="voice-header-label">
              音声設定
            </p>

            <h1>ボイス設定</h1>

            <p className="voice-header-description">
              Desk PALの話す速さや音量を設定できます。
            </p>
          </div>

          {/* VOICEVOXの接続状態 */}
          <div
            className={
              engineConnected
                ? 'voice-engine-status connected'
                : 'voice-engine-status'
            }
          >
            <span className="voice-engine-dot"></span>

            {engineConnected
              ? 'VOICEVOX 接続中'
              : 'VOICEVOX 未接続'}
          </div>
        </header>

        {/* VOICEVOX Engine */}
        <section className="voice-card voice-engine-card">
          <div className="voice-section-title">
            <div className="voice-section-icon">
              ◇
            </div>

            <div>
              <span>エンジン</span>
              <h2>VOICEVOXエンジン</h2>
            </div>
          </div>

          <div className="voice-engine-content">
            <div>
              <span className="voice-item-label">
                Engine状態
              </span>

              <strong>
                {engineConnected
                  ? '正常に接続されています'
                  : '接続されていません'}
              </strong>
            </div>

            <div
              className={
                engineConnected
                  ? 'voice-engine-badge connected'
                  : 'voice-engine-badge'
              }
            >
              <span></span>

              {engineConnected
                ? '接続中'
                : '未接続'}
            </div>
          </div>
        </section>

        {/* 速度・音量の設定 */}
        <section className="voice-settings-grid">
          {/* 話す速さ */}
          <article className="voice-card voice-setting-card">
            <div className="voice-setting-heading">
              <div className="voice-setting-icon pink">
                »
              </div>

              <div>
                <span>スピード</span>
                <h2>話す速さ</h2>
              </div>
            </div>

            <div className="voice-range-value">
              {Number(speed).toFixed(1)}倍
            </div>

            <input
              className="voice-range"
              type="range"
              aria-label="話す速さ"
              min="0.5"
              max="2"
              step="0.1"
              value={speed}
              onChange={(event) =>
                setSpeed(Number(event.target.value))
              }
            />

          </article>

          {/* 音量 */}
          <article className="voice-card voice-setting-card">
            <div className="voice-setting-heading">
              <div className="voice-setting-icon yellow">
                ◖
              </div>

              <div>
                <span>ボリューム</span>
                <h2>音量</h2>
              </div>
            </div>

            <div className="voice-range-value">
              {volume}%
            </div>

            <input
              className="voice-range"
              type="range"
              aria-label="音量"
              min="0"
              max="100"
              step="1"
              value={volume}
              onChange={(event) =>
                setVolume(Number(event.target.value))
              }
            />

          </article>
        </section>

        {/* キャッシュ管理 */}
        <section className="voice-bottom-grid">
          {/* キャッシュ管理 */}
          <article className="voice-card voice-cache-card">
            <div className="voice-section-title">
              <div className="voice-section-icon pink">
                ▤
              </div>

              <div>
                <span>キャッシュ</span>
                <h2>キャッシュ管理</h2>
              </div>
            </div>

            <p className="voice-cache-description">
              よく使用する定型文を登録できます。
            </p>

            {/* 定型文の入力欄 */}
            <div className="voice-phrase-input-row">
              <input
                type="text"
                className="voice-text-input"
                placeholder="定型文を入力"
                value={newPhrase}
                onChange={(event) =>
                  setNewPhrase(event.target.value)
                }
                onKeyDown={handlePhraseKeyDown}
              />

              <button
                type="button"
                className="voice-add-button"
                onClick={addPhrase}
                disabled={newPhrase.trim() === ''}
              >
                ＋ 追加
              </button>
            </div>

            {/* 登録済みの定型文一覧 */}
            <div className="voice-phrase-list">
              {phrases.length === 0 && (
                <div className="voice-empty-message">
                  登録されている定型文はありません。
                </div>
              )}

              {phrases.map((phrase, index) => (
                <div
                  className="voice-phrase-item"
                  key={`${phrase}-${index}`}
                >
                  <span className="voice-phrase-icon">
                    ♪
                  </span>

                  <span className="voice-phrase-text">
                    {phrase}
                  </span>

                  <button
                    type="button"
                    className="voice-delete-button"
                    onClick={() =>
                      setDeleteIndex(index)
                    }
                  >
                    削除
                  </button>
                </div>
              ))}
            </div>
          </article>
        </section>

        {/* 定型文の削除確認：キャンセル時は何も削除しない */}
        {deleteIndex !== null && (
          <div className="voice-modal-overlay" onClick={() => setDeleteIndex(null)}>
            <section className="voice-modal" role="dialog" aria-modal="true"
              aria-labelledby="voice-modal-title" onClick={(event) => event.stopPropagation()}
              onKeyDown={(event) => { if (event.key === 'Escape') setDeleteIndex(null) }}>
              <h2 id="voice-modal-title">定型文を削除しますか？</h2>
              <p className="voice-modal-phrase">{phrases[deleteIndex]}</p>
              <p>削除すると一覧から取り除かれます。</p>
              <div className="voice-modal-actions">
                <button type="button" autoFocus onClick={() => setDeleteIndex(null)}>キャンセル</button>
                <button type="button" className="voice-modal-confirm" onClick={() => {
                  deletePhrase(deleteIndex)
                  setDeleteIndex(null)
                }}>削除する</button>
              </div>
            </section>
          </div>
        )}
      </main>
    </div>
  )
}

export default Voice
