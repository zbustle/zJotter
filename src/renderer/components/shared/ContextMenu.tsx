/**
 * @file src/renderer/components/shared/ContextMenu.tsx
 * @description 美化右键菜单组件（Portal + 动画 + 主题适配）
 * @author zJotter zBustle
 * @created 2026-02-09
 */

import { useEffect, useRef, useState, useCallback } from 'react'
import { createPortal } from 'react-dom'
import { useUIStore } from '../../stores/ui-store'

interface ContextMenuProps {
  onAction: (action: string, targetId: string) => void
}

export function ContextMenu({ onAction }: ContextMenuProps) {
  const contextMenu = useUIStore((s) => s.contextMenu)
  const hideContextMenu = useUIStore((s) => s.hideContextMenu)
  const menuRef = useRef<HTMLDivElement>(null)
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const [show, setShow] = useState(false)

  const handleAction = useCallback((action: string) => {
    onAction(action, contextMenu.targetId)
    hideContextMenu()
  }, [onAction, contextMenu.targetId, hideContextMenu])

  /* 位置调整 + 入场动画 */
  useEffect(() => {
    if (!contextMenu.visible) {
      setShow(false)
      return
    }
    setPos({ x: contextMenu.x, y: contextMenu.y })
    requestAnimationFrame(() => {
      if (menuRef.current) {
        const rect = menuRef.current.getBoundingClientRect()
        let nx = contextMenu.x, ny = contextMenu.y
        if (nx + rect.width > window.innerWidth - 8) nx -= rect.width
        if (ny + rect.height > window.innerHeight - 8) ny -= rect.height
        setPos({ x: Math.max(4, nx), y: Math.max(4, ny) })
      }
      setShow(true)
    })
  }, [contextMenu.visible, contextMenu.x, contextMenu.y])

  /* 点击外部 / Esc 关闭 */
  useEffect(() => {
    if (!contextMenu.visible) return
    const onClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        hideContextMenu()
      }
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') hideContextMenu()
    }
    setTimeout(() => document.addEventListener('mousedown', onClick), 0)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [contextMenu.visible, hideContextMenu])

  if (!contextMenu.visible) return null

  return createPortal(
    <div
      ref={menuRef}
      style={{
        position: 'fixed',
        left: pos.x,
        top: pos.y,
        zIndex: 9999,
        minWidth: 180,
        padding: '4px',
        borderRadius: 10,
        backgroundColor: 'var(--bg-primary)',
        border: '1px solid var(--border)',
        boxShadow: '0 8px 30px rgba(0,0,0,0.18), 0 2px 8px rgba(0,0,0,0.08)',
        backdropFilter: 'blur(12px)',
        opacity: show ? 1 : 0,
        transform: show ? 'scale(1) translateY(0)' : 'scale(0.96) translateY(-4px)',
        transformOrigin: 'top left',
        transition: 'opacity 0.12s ease, transform 0.12s ease',
      }}
    >
      {contextMenu.items.map((item, i) =>
        item.separator ? (
          <div
            key={i}
            style={{
              height: 1,
              margin: '4px 8px',
              backgroundColor: 'var(--border)',
            }}
          />
        ) : (
          <button
            key={i}
            onClick={(e) => {
              e.stopPropagation()
              handleAction(item.action)
            }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              width: '100%',
              padding: '7px 12px',
              border: 'none',
              borderRadius: 6,
              background: 'transparent',
              color: item.danger ? 'var(--danger)' : 'var(--text-primary)',
              fontSize: 13,
              cursor: 'pointer',
              textAlign: 'left',
              transition: 'background-color 0.1s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--bg-hover)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent'
            }}
          >
            {item.label}
          </button>
        )
      )}
    </div>,
    document.body
  )
}
