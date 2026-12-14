import { useState } from 'react'
import Sidebar from '../components/Sidebar.jsx'
import './03-Skill.css'

// 入力文字数の上限
const NAME_MAX = 30
const DESC_MAX = 100

// 連携ツールの初期データ
const initialTools = [
  { id: 1, name: 'GitHub', logo: 'github', icon: 'GH', color: '#424958', desc: 'リポジトリの確認・Issueの管理', connected: true },
  { id: 2, name: 'Slack', logo: 'slack', icon: '#', color: '#611f69', desc: 'チャンネルへの通知・メッセージ送信', connected: true },
  { id: 3, name: 'Notion', logo: 'notion', icon: 'N', color: '#444444', desc: 'ドキュメントの検索・更新', connected: false },
  { id: 4, name: 'Google Drive', logo: 'googledrive', icon: '▲', color: '#198754', desc: 'ファイルの検索・アップロード', connected: false },
  { id: 5, name: 'Googleカレンダー', logo: 'googlecalendar', icon: '31', color: '#4285f4', desc: '予定の確認・登録', connected: true },
]

// Skillの初期データ
const initialSkills = [
  { id: 1, name: 'GitHub連携Skill', icon: '</>', desc: 'リポジトリの情報取得やIssueの作成を行います。', enabled: true },
  { id: 2, name: 'Slack通知Skill', icon: '☏', desc: 'Slackへのメッセージ送信や通知を行います。', enabled: true },
  { id: 3, name: 'Notion検索Skill', icon: '▤', desc: 'Notion内のドキュメントを検索・参照します。', enabled: false },
  { id: 4, name: 'ファイル管理Skill', icon: '☁', desc: 'Google Drive上のファイルを管理します。', enabled: true },
  { id: 5, name: 'スケジュール管理Skill', icon: '▦', desc: 'Googleカレンダーの予定を確認・登録します。', enabled: true },
]

function Skill({ currentPage, setCurrentPage }) {

  // ツールとSkillの管理
  const [tools, setTools] = useState(initialTools)
  const [skills, setSkills] = useState(initialSkills)

  // 絞り込み
  const [filter, setFilter] = useState('all')

  // モーダルの管理
  const [modal, setModal] = useState('')
  const [selected, setSelected] = useState(null)

  // 入力内容
  const [name, setName] = useState('')
  const [desc, setDesc] = useState('')

  // 有効・無効の件数
  const enabledCount = skills.filter(s => s.enabled).length
  const disabledCount = skills.length - enabledCount

  // Skillの絞り込み
  const filteredSkills = skills.filter(s => {
    if (filter === 'enabled') return s.enabled
    if (filter === 'disabled') return !s.enabled
    return true
  })

  // Skillの有効・無効を切り替える
  function toggleSkill(id) {
    setSkills(skills.map(s =>
      s.id === id ? { ...s, enabled: !s.enabled } : s
    ))
  }

  // ツールの接続状態を切り替える
  function toggleTool(id) {
    setTools(tools.map(t =>
      t.id === id ? { ...t, connected: !t.connected } : t
    ))
    closeModal()
  }

  // 追加画面を開く
  function openAdd(type) {
    setName('')
    setDesc('')
    setSelected(null)
    setModal(type)
  }

  // Skillの編集画面を開く
  function openEdit(s) {
    setSelected(s)
    setName(s.name)
    setDesc(s.desc)
    setModal('editSkill')
  }

  // Skillの追加・編集
  function saveSkill() {
    if (!name.trim() || name.length > NAME_MAX || desc.length > DESC_MAX) return

    if (modal === 'editSkill') {
      setSkills(skills.map(s =>
        s.id === selected.id
          ? { ...s, name: name.trim(), desc: desc.trim() }
          : s
      ))
    } else {
      setSkills([
        ...skills,
        {
          id: Date.now(),
          name: name.trim(),
          desc: desc.trim(),
          icon: '✦',
          enabled: true,
        },
      ])
    }

    closeModal()
  }

  // 連携ツールの追加
  function addTool() {
    if (!name.trim() || name.length > NAME_MAX || desc.length > DESC_MAX) return

    setTools([
      ...tools,
      {
        id: Date.now(),
        name: name.trim(),
        desc: desc.trim(),
        icon: '↗',
        color: '#d57e9f',
        connected: false,
      },
    ])

    closeModal()
  }

  // Skillの削除
  function deleteSkill() {
    setSkills(skills.filter(s => s.id !== selected.id))
    closeModal()
  }

  // モーダルを閉じる
  function closeModal() {
    setModal('')
    setSelected(null)
    setName('')
    setDesc('')
  }

  return (
    <div className="skill-page">

      {/* 共通ナビゲーション */}
      <Sidebar
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />

      <main className="skill-main">

        {/* ページタイトル */}
        <div className="skill-header">
          <div className="skill-header-icon">✦</div>
          <div>
            <h1>連携ツール・Skill管理</h1>
          </div>
        </div>

        <div className="skill-grid">

          {/* 左側：連携ツール */}
          <section className="skill-panel">

            <div className="skill-panel-header">
              <h2><span>↗</span> 連携ツール</h2>

              <button
                className="skill-add-button"
                onClick={() => openAdd('addTool')}
              >
                ＋ 連携を追加
              </button>
            </div>

            <div className="skill-tool-list">

              {tools.map(t => (
                <button
                  key={t.id}
                  className="skill-tool-row"
                  onClick={() => {
                    setSelected(t)
                    setModal('tool')
                  }}
                >

                  <div
                    className="skill-tool-icon"
                    style={{ background: t.color }}
                  >
                    {t.logo ? (
                      <img
                        src={`https://cdn.simpleicons.org/${t.logo}/${t.logo === 'github' || t.logo === 'notion' ? 'ffffff' : ''}`.replace(/\/$/, '')}
                        alt=""
                        onError={e => { e.currentTarget.hidden = true; e.currentTarget.nextElementSibling.hidden = false }}
                      />
                    ) : null}
                    <span hidden={Boolean(t.logo)}>{t.icon}</span>
                  </div>

                  <div className="skill-row-info">
                    <h3 title={t.name}>{t.name}</h3>
                    <p title={t.desc}>{t.desc}</p>
                  </div>

                  <span className={
                    t.connected
                      ? 'skill-status connected'
                      : 'skill-status disconnected'
                  }>
                    ● {t.connected ? '接続中' : '未接続'}
                  </span>

                  <span className="skill-arrow">›</span>

                </button>
              ))}

            </div>
          </section>

          {/* 右側：Skill管理 */}
          <section className="skill-panel">

            <div className="skill-panel-header">
              <h2><span>▱</span> Skill管理</h2>

              <button
                className="skill-add-button"
                onClick={() => openAdd('addSkill')}
              >
                ＋ Skillを追加
              </button>
            </div>

            {/* 絞り込みボタン */}
            <div className="skill-filters">

              <button
                className={filter === 'all' ? 'active' : ''}
                onClick={() => setFilter('all')}
              >
                すべて ({skills.length})
              </button>

              <button
                className={filter === 'enabled' ? 'active' : ''}
                onClick={() => setFilter('enabled')}
              >
                有効 ({enabledCount})
              </button>

              <button
                className={filter === 'disabled' ? 'active' : ''}
                onClick={() => setFilter('disabled')}
              >
                無効 ({disabledCount})
              </button>

            </div>

            {/* Skill一覧 */}
            <div className="skill-list">

              {filteredSkills.map(s => (
                <div className="skill-item" key={s.id}>

                  <div className="skill-item-icon">
                    {s.icon}
                  </div>

                  <div className="skill-row-info">
                    <h3 title={s.name}>{s.name}</h3>
                    <p title={s.desc}>{s.desc}</p>
                  </div>

                  {/* 有効・無効スイッチ */}
                  <div className="skill-switch-group">

                    <button
                      type="button"
                      role="switch"
                      aria-checked={s.enabled}
                      aria-label={`${s.name}の有効・無効`}
                      className={
                        s.enabled
                          ? 'skill-switch enabled'
                          : 'skill-switch'
                      }
                      onClick={() => toggleSkill(s.id)}
                    >
                      <span />
                    </button>

                    <span>{s.enabled ? '有効' : '無効'}</span>

                  </div>

                  {/* 編集ボタン */}
                  <button
                    className="skill-icon-button"
                    title="編集"
                    aria-label="編集"
                    onClick={() => openEdit(s)}
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="m16 3 5 5L8 21H3v-5L16 3Z" />
                      <path d="m13 6 5 5" />
                    </svg>
                  </button>

                  {/* 削除ボタン */}
                  <button
                    className="skill-icon-button skill-delete-button"
                    title="削除"
                    aria-label="削除"
                    onClick={() => {
                      setSelected(s)
                      setModal('delete')
                    }}
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7M14 10v7" />
                    </svg>
                  </button>

                </div>
              ))}

              {filteredSkills.length === 0 && (
                <p className="skill-empty">
                  該当するSkillはありません。
                </p>
              )}

            </div>
          </section>
        </div>
      </main>

      {/* モーダル */}
      {modal && (
        <div
          className="skill-modal-overlay"
          onClick={closeModal}
        >
          <div
            className="skill-modal"
            role="dialog"
            aria-modal="true"
            aria-label="連携ツール・Skill設定"
            onClick={e => e.stopPropagation()}
          >

            {/* 追加・編集画面 */}
            {(
              modal === 'addTool' ||
              modal === 'addSkill' ||
              modal === 'editSkill'
            ) && (
              <>
                <h2>
                  {modal === 'addTool' && '連携ツールを追加'}
                  {modal === 'addSkill' && 'Skillを追加'}
                  {modal === 'editSkill' && 'Skillを編集'}
                </h2>

                <label htmlFor="skill-name">名前</label>

                <input
                  id="skill-name"
                  maxLength={NAME_MAX}
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="名前を入力"
                />
                <div className="skill-char-count">{name.length} / {NAME_MAX}文字</div>

                <label htmlFor="skill-desc">説明</label>

                <textarea
                  id="skill-desc"
                  maxLength={DESC_MAX}
                  value={desc}
                  onChange={e => setDesc(e.target.value)}
                  placeholder="説明を入力"
                />
                <div className="skill-char-count">{desc.length} / {DESC_MAX}文字</div>

                <div className="skill-modal-actions">

                  <button
                    className="skill-cancel-button"
                    onClick={closeModal}
                  >
                    キャンセル
                  </button>

                  <button
                    className="skill-add-button"
                    disabled={!name.trim() || name.length > NAME_MAX || desc.length > DESC_MAX}
                    onClick={
                      modal === 'addTool' ? addTool : saveSkill
                    }
                  >
                    保存
                  </button>

                </div>
              </>
            )}

            {/* 接続設定画面 */}
            {modal === 'tool' && selected && (
              <>
                <h2>{selected.name}</h2>

                <p>{selected.desc}</p>

                <p>
                  接続状態：
                  {selected.connected ? '接続中' : '未接続'}
                </p>

                <div className="skill-modal-actions">

                  <button
                    className="skill-cancel-button"
                    onClick={closeModal}
                  >
                    閉じる
                  </button>

                  <button
                    className="skill-add-button"
                    onClick={() => toggleTool(selected.id)}
                  >
                    {selected.connected ? '接続を解除' : '接続する'}
                  </button>

                </div>
              </>
            )}

            {/* 削除確認画面 */}
            {modal === 'delete' && selected && (
              <>
                <h2>Skillの削除</h2>

                <p>
                  「{selected.name}」を削除しますか？
                </p>

                <div className="skill-modal-actions">

                  <button
                    className="skill-cancel-button"
                    onClick={closeModal}
                  >
                    キャンセル
                  </button>

                  <button
                    className="skill-danger-button"
                    onClick={deleteSkill}
                  >
                    削除する
                  </button>

                </div>
              </>
            )}

          </div>
        </div>
      )}

    </div>
  )
}

export default Skill