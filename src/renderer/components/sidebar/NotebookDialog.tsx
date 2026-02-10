/**
 * @file src/renderer/components/sidebar/NotebookDialog.tsx
 * @description 新建笔记本对话框组件
 * 简单的模态对话框，输入笔记本名称后创建
 * @author zJotter zBustle
 * @created 2026-02-09
 */

import { useState } from 'react'
import { useNotebookStore } from '../../stores/notebook-store'
import { useUIStore } from '../../stores/ui-store'

export function NotebookDialog() {
  const [title, setTitle] = useState('')
  const createNotebook = useNotebookStore((s) => s.createNotebook)
  const setShow = useUIStore((s) => s.setShowNewNotebookDialog)

  /** 提交创建笔记本 */
  const handleSubmit = async () => {
    if (title.trim()) {
      await createNotebook(title.trim())
      setTitle('')
      setShow(false)
    }
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      {/* 遮罩层 */}
      <div
        className="absolute inset-0 bg-black/50"
        onClick={() => setShow(false)}
      />
      {/* 对话框 */}
      <div
        className="relative rounded-lg p-5 w-80 shadow-xl"
        style={{ backgroundColor: 'var(--bg-primary)' }}
      >
        <h3
          className="text-sm font-semibold mb-3"
          style={{ color: 'var(--text-primary)' }}
        >
          新建笔记本
        </h3>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
          placeholder="输入笔记本名称..."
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
            创建
          </button>
        </div>
      </div>
    </div>
  )
}
