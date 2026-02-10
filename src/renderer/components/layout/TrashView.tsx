/**
 * @file src/renderer/components/layout/TrashView.tsx
 * @description 回收站视图组件
 *
 * 显示已删除的笔记，支持恢复和永久删除。
 *
 * @author zJotter zBustle
 * @created 2026-02-09
 */

import { useEffect } from 'react'
import { useNoteStore } from '../../stores/note-store'

export function TrashView() {
  const trashedNotes = useNoteStore((s) => s.trashedNotes)
  const loadTrashedNotes = useNoteStore((s) => s.loadTrashedNotes)
  const restoreNote = useNoteStore((s) => s.restoreNote)
  const deleteNotePermanently = useNoteStore((s) => s.deleteNotePermanently)

  useEffect(() => {
    loadTrashedNotes()
  }, [loadTrashedNotes])

  const formatDate = (dateStr: string): string => {
    const date = new Date(dateStr + 'Z')
    return date.toLocaleDateString('zh-CN', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div className="flex flex-col h-full">
      <div className="p-3">
        <h2
          className="text-sm font-semibold"
          style={{ color: 'var(--text-primary)' }}
        >
          回收站
        </h2>
        <p
          className="text-xs mt-1"
          style={{ color: 'var(--text-muted)' }}
        >
          {trashedNotes.length} 个已删除笔记
        </p>
      </div>

      <div className="flex-1 overflow-y-auto px-2 pb-2">
        {trashedNotes.length === 0 ? (
          <p
            className="text-center text-sm mt-8"
            style={{ color: 'var(--text-muted)' }}
          >
            回收站为空
          </p>
        ) : (
          trashedNotes.map((note) => (
            <div
              key={note.id}
              className="p-3 mb-1 rounded-lg"
              style={{ backgroundColor: 'var(--bg-hover)' }}
            >
              <h3
                className="text-sm font-medium truncate"
                style={{ color: 'var(--text-primary)' }}
              >
                {note.title || '无标题'}
              </h3>
              <p
                className="text-xs mt-1"
                style={{ color: 'var(--text-muted)' }}
              >
                删除于 {formatDate(note.updated_at)}
              </p>
              <div className="flex gap-2 mt-2">
                <button
                  onClick={() => restoreNote(note.id)}
                  className="px-2 py-1 rounded text-xs font-medium"
                  style={{
                    backgroundColor: 'var(--accent)',
                    color: '#FFFFFF'
                  }}
                >
                  恢复
                </button>
                <button
                  onClick={() => {
                    if (confirm('永久删除此笔记？此操作不可撤销。')) {
                      deleteNotePermanently(note.id)
                    }
                  }}
                  className="px-2 py-1 rounded text-xs"
                  style={{ color: 'var(--danger)' }}
                >
                  永久删除
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
