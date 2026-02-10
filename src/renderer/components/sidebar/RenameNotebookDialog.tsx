/**
 * @file src/renderer/components/sidebar/RenameNotebookDialog.tsx
 * @description 重命名笔记本对话框
 * @author zJotter zBustle
 * @created 2026-02-09
 */

import { useState, useEffect } from 'react'
import { useNotebookStore } from '../../stores/notebook-store'
import { useUIStore } from '../../stores/ui-store'

export function RenameNotebookDialog() {
  const [title, setTitle] = useState('')
  const updateNotebook = useNotebookStore((s) => s.updateNotebook)
  const notebooks = useNotebookStore((s) => s.notebooks)
  const renameId = useUIStore((s) => s.renameNotebookId)
  const setShow = useUIStore((s) => s.setShowRenameNotebookDialog)

  useEffect(() => {
    if (renameId) {
      const nb = notebooks.find((n) => n.id === renameId)
      if (nb) setTitle(nb.title)
    }
  }, [renameId, notebooks])

  const handleSubmit = async () => {
    if (title.trim() && renameId) {
      await updateNotebook(renameId, title.trim())
      setShow(false)
    }
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      <div
        className="absolute inset-0 bg-black/50"
        onClick={() => setShow(false)}
      />
      <div
        className="relative rounded-lg p-5 w-80 shadow-xl"
        style={{ backgroundColor: 'var(--bg-primary)' }}
      >
        <h3
          className="text-sm font-semibold mb-3"
          style={{ color: 'var(--text-primary)' }}
        >
          重命名笔记本
        </h3>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
          placeholder="输入新名称..."
          autoFocus
          className="w-full px-3 py-2 rounded-md text-sm outline-none mb-4"
          style={{
            backgroundColor: 'var(--bg-secondary)',
            color: 'var(--text-primary)',
            border: '1px solid var(--border)'
          }}
        />
        <div className="flex justify-end gap-2">
          <button
            onClick={() => setShow(false)}
            className="px-4 py-1.5 rounded-md text-sm"
            style={{ color: 'var(--text-secondary)' }}
          >
            取消
          </button>
          <button
            onClick={handleSubmit}
            className="px-4 py-1.5 rounded-md text-sm font-medium"
            style={{
              backgroundColor: 'var(--accent)',
              color: '#FFFFFF'
            }}
          >
            确认
          </button>
        </div>
      </div>
    </div>
  )
}
