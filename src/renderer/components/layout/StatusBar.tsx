/**
 * @file src/renderer/components/layout/StatusBar.tsx
 * @description 底部状态栏组件（含主题切换弹窗）
 * @author zJotter zBustle
 * @created 2026-02-09
 */

import { useState, useRef, useEffect } from 'react'
import { useNoteStore } from '../../stores/note-store'
import { useSettingsStore } from '../../stores/settings-store'
import { getThemeById, getAllThemes } from '../../assets/styles/themes/theme-manager'

const MAX_VISIBLE_THEMES = 10

export function StatusBar() {
  const selectedNote = useNoteStore((s) => s.selectedNote)
  const saveStatus = useNoteStore((s) => s.saveStatus)
  const themeId = useSettingsStore((s) => s.themeId)
  const setTheme = useSettingsStore((s) => s.setTheme)
  const theme = getThemeById(themeId)
  const allThemes = getAllThemes()

  const [showPicker, setShowPicker] = useState(false)
  const [showAll, setShowAll] = useState(false)
  const pickerRef = useRef<HTMLDivElement>(null)

  const body = selectedNote?.body || ''
  const charCount = body.length
  const lineCount = body ? body.split('\n').length : 0

  const saveText =
    saveStatus === 'saving' ? '保存中...' :
    saveStatus === 'saved' ? '已保存' : ''

  const visibleThemes = showAll ? allThemes : allThemes.slice(0, MAX_VISIBLE_THEMES)
  const hasMore = allThemes.length > MAX_VISIBLE_THEMES

  /* 点击外部关闭 */
  useEffect(() => {
    if (!showPicker) return
    const handler = (e: MouseEvent) => {
      if (pickerRef.current && !pickerRef.current.contains(e.target as Node)) {
        setShowPicker(false)
        setShowAll(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [showPicker])

  return (
    <div
      className="h-6 flex items-center px-4 text-xs shrink-0 border-t"
      style={{
        backgroundColor: 'var(--bg-sidebar)',
        color: 'var(--text-muted)',
        borderColor: 'var(--border)',
      }}
    >
      {selectedNote && (
        <>
          <span>字数: {charCount}</span>
          <span className="mx-3">|</span>
          <span>行: {lineCount}</span>
          <span className="mx-3">|</span>
          <span>Markdown</span>
        </>
      )}
      <div className="flex-1" />
      {saveText && (
        <span style={{ color: 'var(--success)' }}>{saveText}</span>
      )}

      {/* 主题切换器 */}
      <div className="relative ml-4" ref={pickerRef}>
        <button
          onClick={() => setShowPicker((v) => !v)}
          className="flex items-center gap-1.5 cursor-pointer rounded px-1.5 py-0.5 transition-colors"
          style={{
            color: 'var(--text-muted)',
            border: 'none',
            background: 'transparent',
            fontSize: 11,
          }}
          onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'var(--bg-hover)' }}
          onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent' }}
        >
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              backgroundColor: theme.colors.accent,
              flexShrink: 0,
            }}
          />
          {theme.name}
        </button>

        {showPicker && (
          <div
            style={{
              position: 'absolute',
              bottom: '100%',
              right: 0,
              marginBottom: 6,
              padding: '6px 0',
              borderRadius: 8,
              backgroundColor: 'var(--bg-primary)',
              border: '1px solid var(--border)',
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.2)',
              minWidth: 200,
              zIndex: 100,
            }}
          >
            <div
              style={{
                padding: '4px 12px 8px',
                fontSize: 11,
                fontWeight: 600,
                color: 'var(--text-muted)',
              }}
            >
              选择主题
            </div>
            <div style={{ maxHeight: 320, overflowY: 'auto' }}>
            {visibleThemes.map((t) => {
              const isActive = t.id === themeId
              return (
                <button
                  key={t.id}
                  onClick={() => {
                    setTheme(t.id)
                    setShowPicker(false)
                    setShowAll(false)
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    width: '100%',
                    padding: '6px 12px',
                    border: 'none',
                    background: isActive ? 'var(--bg-selected)' : 'transparent',
                    color: isActive ? 'var(--accent)' : 'var(--text-primary)',
                    fontSize: 12,
                    fontWeight: isActive ? 600 : 400,
                    cursor: 'pointer',
                    textAlign: 'left',
                    transition: 'background-color 0.1s',
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) e.currentTarget.style.backgroundColor = 'var(--bg-hover)'
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) e.currentTarget.style.backgroundColor = 'transparent'
                  }}
                >
                  <span
                    style={{
                      width: 14,
                      height: 14,
                      borderRadius: 4,
                      backgroundColor: t.colors.bgPrimary,
                      border: '1px solid var(--border)',
                      flexShrink: 0,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <span
                      style={{
                        width: 6,
                        height: 6,
                        borderRadius: '50%',
                        backgroundColor: t.colors.accent,
                      }}
                    />
                  </span>
                  <span>{t.name}</span>
                  <span
                    style={{
                      marginLeft: 'auto',
                      fontSize: 10,
                      color: 'var(--text-muted)',
                    }}
                  >
                    {t.type === 'dark' ? '深' : '浅'}
                  </span>
                </button>
              )
            })}
            </div>
            {hasMore && !showAll && (
              <button
                onClick={() => setShowAll(true)}
                style={{
                  display: 'block',
                  width: '100%',
                  padding: '6px 12px',
                  border: 'none',
                  background: 'transparent',
                  color: 'var(--accent)',
                  fontSize: 11,
                  cursor: 'pointer',
                  textAlign: 'center',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'var(--bg-hover)' }}
                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent' }}
              >
                显示全部 ({allThemes.length})
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
