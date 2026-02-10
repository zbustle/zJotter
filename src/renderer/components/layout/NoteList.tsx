/**
 * @file src/renderer/components/layout/NoteList.tsx
 * @description 笔记列表组件 - 显示当前笔记本下的笔记卡片
 *
 * 支持搜索、新建、右键菜单（置顶、移动、导出、删除）、导入。
 *
 * @author zJotter zBustle
 * @created 2026-02-09
 */

import { useNoteStore } from '../../stores/note-store'
import { useNotebookStore } from '../../stores/notebook-store'
import { useUIStore } from '../../stores/ui-store'
import type { Note } from '../../types'

export function NoteList() {
  const notes = useNoteStore((s) => s.notes)
  const selectedNote = useNoteStore((s) => s.selectedNote)
  const selectNote = useNoteStore((s) => s.selectNote)
  const createNote = useNoteStore((s) => s.createNote)
  const importNotes = useNoteStore((s) => s.importNotes)
  const selectedNotebookId = useNotebookStore((s) => s.selectedNotebookId)
  const searchQuery = useUIStore((s) => s.searchQuery)
  const setSearchQuery = useUIStore((s) => s.setSearchQuery)
  const searchNotes = useNoteStore((s) => s.searchNotes)
  const loadNotes = useNoteStore((s) => s.loadNotes)
  const showContextMenu = useUIStore((s) => s.showContextMenu)

  const handleNewNote = async () => {
    if (selectedNotebookId) {
      await createNote(selectedNotebookId)
    }
  }

  const handleSearch = (query: string) => {
    setSearchQuery(query)
    if (query.trim()) {
      searchNotes(query)
    } else if (selectedNotebookId) {
      loadNotes(selectedNotebookId)
    }
  }

  const handleImport = async () => {
    if (selectedNotebookId) {
      await importNotes(selectedNotebookId)
    }
  }

  const handleNoteContextMenu = (e: React.MouseEvent, note: Note) => {
    e.preventDefault()
    selectNote(note.id)
    showContextMenu(e.clientX, e.clientY, note.id, 'note', [
      { label: note.is_pinned ? '取消置顶' : '置顶', action: 'togglePin' },
      { label: '移动到...', action: 'move' },
      { label: '导出为 Markdown', action: 'export' },
      { label: '', action: '', separator: true },
      { label: '删除', action: 'trash', danger: true },
    ])
  }

  const getExcerpt = (note: Note): string => {
    const text = note.body.replace(/[#*`>\-\[\]]/g, '').trim()
    return text.length > 80 ? text.slice(0, 80) + '...' : text || '空笔记'
  }

  const formatDate = (dateStr: string): string => {
    const date = new Date(dateStr + 'Z')
    const now = new Date()
    const diff = now.getTime() - date.getTime()
    const minutes = Math.floor(diff / 60000)
    if (minutes < 1) return '刚刚'
    if (minutes < 60) return `${minutes} 分钟前`
    const hours = Math.floor(minutes / 60)
    if (hours < 24) return `${hours} 小时前`
    const days = Math.floor(hours / 24)
    if (days < 7) return `${days} 天前`
    return date.toLocaleDateString('zh-CN')
  }

  return (
    <div className="flex flex-col h-full">
      <div className="p-3 space-y-2">
        <input
          type="text"
          placeholder="搜索笔记..."
          value={searchQuery}
          onChange={(e) => handleSearch(e.target.value)}
          className="w-full px-3 py-1.5 rounded-md text-sm outline-none"
          style={{
            backgroundColor: 'var(--bg-hover)',
            color: 'var(--text-primary)',
            border: '1px solid var(--border)'
          }}
        />
        <div className="flex gap-1.5">
          <button
            onClick={handleNewNote}
            className="flex-1 py-1.5 rounded-md text-sm font-medium
                       hover:opacity-90 transition-opacity"
            style={{
              backgroundColor: 'var(--accent)',
              color: '#FFFFFF'
            }}
          >
            + 新建
          </button>
          <button
            onClick={handleImport}
            className="px-3 py-1.5 rounded-md text-sm
                       hover:opacity-90 transition-opacity"
            style={{
              backgroundColor: 'var(--bg-hover)',
              color: 'var(--text-secondary)',
              border: '1px solid var(--border)'
            }}
            title="导入 Markdown 文件"
          >
            导入
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-2 pb-2">
        {notes.length === 0 ? (
          <p
            className="text-center text-sm mt-8"
            style={{ color: 'var(--text-muted)' }}
          >
            暂无笔记
          </p>
        ) : (
          notes.map((note) => (
            <div
              key={note.id}
              onClick={() => selectNote(note.id)}
              onContextMenu={(e) => handleNoteContextMenu(e, note)}
              className="p-3 mb-1 rounded-lg cursor-pointer transition-colors"
              style={{
                backgroundColor:
                  selectedNote?.id === note.id
                    ? 'var(--bg-selected)'
                    : 'transparent',
                borderLeft:
                  selectedNote?.id === note.id
                    ? '3px solid var(--accent)'
                    : '3px solid transparent'
              }}
            >
              <div className="flex items-center gap-1">
                {note.is_pinned === 1 && (
                  <span className="text-xs" title="已置顶">📌</span>
                )}
                <h3
                  className="text-sm font-medium truncate flex-1"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {note.title || '无标题'}
                </h3>
              </div>
              <p
                className="text-xs mt-1 line-clamp-2"
                style={{ color: 'var(--text-secondary)' }}
              >
                {getExcerpt(note)}
              </p>
              <p
                className="text-xs mt-1"
                style={{ color: 'var(--text-muted)' }}
              >
                {formatDate(note.updated_at)}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
