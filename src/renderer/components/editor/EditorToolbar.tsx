/**
 * @file src/renderer/components/editor/EditorToolbar.tsx
 * @description 编辑器格式化工具栏（展开式，减少留白）
 * @author zJotter zBustle
 * @created 2026-02-09
 */

import { useState, useEffect, useRef, useCallback } from 'react'
import { ColorPicker } from './ColorPicker'

interface EditorToolbarProps {
  onFormat: (command: string) => void
}

/** 工具栏按钮 */
function TBtn({ title, onClick, children }: {
  title: string
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      className="px-1.5 py-0.5 rounded text-xs cursor-pointer transition-colors select-none"
      style={{ color: 'var(--text-primary)', background: 'transparent' }}
      onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'var(--bg-hover)' }}
      onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent' }}
      onClick={onClick}
      title={title}
    >
      {children}
    </button>
  )
}

/** 分隔线 */
function Sep() {
  return <div className="w-px h-4 mx-0.5" style={{ backgroundColor: 'var(--border)' }} />
}

export function EditorToolbar({ onFormat }: EditorToolbarProps) {
  const [showHeadingMenu, setShowHeadingMenu] = useState(false)
  const [showColorPicker, setShowColorPicker] = useState(false)
  const headingRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (headingRef.current && !headingRef.current.contains(e.target as Node)) {
        setShowHeadingMenu(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const handleHeadingItem = useCallback(
    (cmd: string) => { onFormat(cmd); setShowHeadingMenu(false) },
    [onFormat]
  )

  const headings = [
    { label: 'H1', command: 'heading1' },
    { label: 'H2', command: 'heading2' },
    { label: 'H3', command: 'heading3' },
    { label: 'H4', command: 'heading4' },
    { label: 'H5', command: 'heading5' },
    { label: 'H6', command: 'heading6' },
  ]

  return (
    <div
      className="flex items-center flex-wrap gap-0.5 px-3 py-1 border-b shrink-0"
      style={{
        borderColor: 'var(--border)',
        backgroundColor: 'var(--bg-primary)',
      }}
    >
      {/* 文本格式 */}
      <TBtn title="加粗 (Cmd+B)" onClick={() => onFormat('bold')}>
        <strong>B</strong>
      </TBtn>
      <TBtn title="斜体 (Cmd+I)" onClick={() => onFormat('italic')}>
        <em>I</em>
      </TBtn>
      <TBtn title="删除线 (Cmd+Shift+X)" onClick={() => onFormat('strikethrough')}>
        <s>S</s>
      </TBtn>
      <TBtn title="行内代码 (Cmd+E)" onClick={() => onFormat('code')}>
        {'<>'}
      </TBtn>
      <TBtn title="高亮" onClick={() => onFormat('highlight')}>
        <span style={{ backgroundColor: '#FFEAA7', padding: '0 2px', borderRadius: 2 }}>H</span>
      </TBtn>

      <Sep />

      {/* 标题下拉 */}
      <div className="relative" ref={headingRef}>
        <button
          className="px-1.5 py-0.5 rounded text-xs cursor-pointer transition-colors select-none flex items-center gap-0.5"
          style={{ color: 'var(--text-primary)', background: 'transparent' }}
          onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'var(--bg-hover)' }}
          onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent' }}
          onClick={() => setShowHeadingMenu((v) => !v)}
          title="标题"
        >
          <span style={{ fontWeight: 700 }}>H</span>
          <span style={{ fontSize: 8, color: 'var(--text-muted)' }}>▾</span>
        </button>
        {showHeadingMenu && (
          <div
            className="absolute top-full left-0 mt-1 py-1 rounded shadow-lg z-50"
            style={{
              backgroundColor: 'var(--bg-primary)',
              border: '1px solid var(--border)',
              minWidth: 90,
            }}
          >
            {headings.map((h) => (
              <button
                key={h.command}
                className="w-full text-left px-3 py-1 text-xs cursor-pointer transition-colors"
                style={{ color: 'var(--text-primary)' }}
                onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'var(--bg-hover)' }}
                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent' }}
                onClick={() => handleHeadingItem(h.command)}
              >
                {h.label}
              </button>
            ))}
            <button
              className="w-full text-left px-3 py-1 text-xs cursor-pointer transition-colors"
              style={{ color: 'var(--text-muted)' }}
              onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'var(--bg-hover)' }}
              onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent' }}
              onClick={() => handleHeadingItem('paragraph')}
            >
              正文
            </button>
          </div>
        )}
      </div>

      <Sep />

      {/* 列表 */}
      <TBtn title="无序列表" onClick={() => onFormat('bulletList')}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="9" y1="6" x2="20" y2="6" /><line x1="9" y1="12" x2="20" y2="12" /><line x1="9" y1="18" x2="20" y2="18" />
          <circle cx="5" cy="6" r="1" fill="currentColor" /><circle cx="5" cy="12" r="1" fill="currentColor" /><circle cx="5" cy="18" r="1" fill="currentColor" />
        </svg>
      </TBtn>
      <TBtn title="有序列表" onClick={() => onFormat('orderedList')}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="10" y1="6" x2="20" y2="6" /><line x1="10" y1="12" x2="20" y2="12" /><line x1="10" y1="18" x2="20" y2="18" />
          <text x="3" y="8" fontSize="7" fill="currentColor" stroke="none" fontWeight="bold">1</text>
          <text x="3" y="14" fontSize="7" fill="currentColor" stroke="none" fontWeight="bold">2</text>
          <text x="3" y="20" fontSize="7" fill="currentColor" stroke="none" fontWeight="bold">3</text>
        </svg>
      </TBtn>
      <TBtn title="任务列表" onClick={() => onFormat('taskList')}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="7" height="7" rx="1" /><path d="M5 8l2 2 4-4" strokeWidth="1.5" />
          <line x1="14" y1="6" x2="21" y2="6" /><rect x="3" y="14" width="7" height="7" rx="1" /><line x1="14" y1="17" x2="21" y2="17" />
        </svg>
      </TBtn>

      <Sep />

      {/* 块级元素 */}
      <TBtn title="引用" onClick={() => onFormat('blockquote')}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
          <path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z" />
        </svg>
      </TBtn>
      <TBtn title="代码块" onClick={() => onFormat('codeBlock')}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" />
        </svg>
      </TBtn>
      <TBtn title="表格" onClick={() => onFormat('table')}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <line x1="3" y1="9" x2="21" y2="9" /><line x1="3" y1="15" x2="21" y2="15" />
          <line x1="9" y1="3" x2="9" y2="21" /><line x1="15" y1="3" x2="15" y2="21" />
        </svg>
      </TBtn>
      <TBtn title="分割线" onClick={() => onFormat('hr')}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="2" y1="12" x2="22" y2="12" />
        </svg>
      </TBtn>

      <Sep />

      {/* 文字颜色 */}
      <div className="relative">
        <button
          className="px-1.5 py-0.5 rounded text-xs cursor-pointer transition-colors select-none"
          style={{ color: 'var(--text-primary)', background: 'transparent' }}
          onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'var(--bg-hover)' }}
          onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent' }}
          onClick={() => setShowColorPicker((v) => !v)}
          title="文字颜色"
        >
          <span style={{ borderBottom: '2px solid var(--accent)', paddingBottom: 1 }}>A</span>
        </button>
        {showColorPicker && (
          <ColorPicker
            onSelect={(color) => { onFormat(`textColor:${color}`); setShowColorPicker(false) }}
            onClose={() => setShowColorPicker(false)}
          />
        )}
      </div>

      {/* 链接 */}
      <TBtn title="插入链接 (Cmd+K)" onClick={() => onFormat('link')}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71" />
          <path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" />
        </svg>
      </TBtn>
    </div>
  )
}
