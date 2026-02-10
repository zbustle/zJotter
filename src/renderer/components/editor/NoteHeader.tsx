/**
 * @file src/renderer/components/editor/NoteHeader.tsx
 * @description 笔记标题编辑组件
 * 显示在编辑器顶部，支持直接编辑笔记标题
 * @author zJotter zBustle
 * @created 2026-02-09
 */

import { useState, useEffect, useRef } from 'react'
import { useNoteStore } from '../../stores/note-store'

export function NoteHeader() {
  const selectedNote = useNoteStore((s) => s.selectedNote)
  const updateNote = useNoteStore((s) => s.updateNote)
  const [title, setTitle] = useState('')
  const timerRef = useRef<ReturnType<typeof setTimeout>>()

  /* 当选中笔记变化时，同步标题 */
  useEffect(() => {
    setTitle(selectedNote?.title || '')
  }, [selectedNote?.id])

  /**
   * 标题变化时自动保存（防抖 800ms）
   * 避免每次按键都触发数据库写入
   */
  const handleChange = (newTitle: string) => {
    setTitle(newTitle)
    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => {
      if (selectedNote) {
        updateNote(selectedNote.id, newTitle, selectedNote.body)
      }
    }, 800)
  }

  return (
    <div
      className="px-8 pt-6 pb-2 border-b shrink-0"
      style={{ borderColor: 'var(--border)' }}
    >
      <input
        type="text"
        value={title}
        onChange={(e) => handleChange(e.target.value)}
        placeholder="无标题"
        className="w-full text-2xl font-bold outline-none bg-transparent"
        style={{ color: 'var(--text-primary)' }}
      />
    </div>
  )
}
