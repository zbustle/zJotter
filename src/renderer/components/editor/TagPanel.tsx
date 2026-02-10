/**
 * @file src/renderer/components/editor/TagPanel.tsx
 * @description 笔记标签面板组件
 *
 * 显示在编辑器标题下方，管理当前笔记的标签。
 *
 * @author zJotter zBustle
 * @created 2026-02-09
 */

import { useState, useEffect } from 'react'
import { useTagStore } from '../../stores/tag-store'
import { useNoteStore } from '../../stores/note-store'

export function TagPanel() {
  const selectedNote = useNoteStore((s) => s.selectedNote)
  const tags = useTagStore((s) => s.tags)
  const noteTags = useTagStore((s) => s.noteTags)
  const loadTags = useTagStore((s) => s.loadTags)
  const loadNoteTags = useTagStore((s) => s.loadNoteTags)
  const addTagToNote = useTagStore((s) => s.addTagToNote)
  const removeTagFromNote = useTagStore((s) => s.removeTagFromNote)
  const createTag = useTagStore((s) => s.createTag)
  const [showPicker, setShowPicker] = useState(false)
  const [newTagName, setNewTagName] = useState('')

  useEffect(() => {
    loadTags()
  }, [loadTags])

  useEffect(() => {
    if (selectedNote) {
      loadNoteTags(selectedNote.id)
    }
  }, [selectedNote?.id, loadNoteTags])

  const availableTags = tags.filter(
    (t) => !noteTags.some((nt) => nt.id === t.id)
  )

  const handleCreateAndAdd = async () => {
    if (!newTagName.trim() || !selectedNote) return
    const tag = await createTag(newTagName.trim())
    await addTagToNote(selectedNote.id, tag.id)
    setNewTagName('')
    setShowPicker(false)
  }

  if (!selectedNote) return null

  return (
    <div
      className="px-8 pb-2 flex items-center gap-1.5 flex-wrap"
    >
      {noteTags.map((tag) => (
        <span
          key={tag.id}
          className="inline-flex items-center gap-1 px-2 py-0.5
                     rounded-full text-xs"
          style={{
            backgroundColor: tag.color + '20',
            color: tag.color
          }}
        >
          {tag.name}
          <button
            onClick={() => removeTagFromNote(selectedNote.id, tag.id)}
            className="hover:opacity-70 ml-0.5"
          >
            x
          </button>
        </span>
      ))}

      <div className="relative">
        <button
          onClick={() => setShowPicker(!showPicker)}
          className="px-1.5 py-0.5 rounded text-xs"
          style={{ color: 'var(--text-muted)' }}
        >
          + 标签
        </button>

        {showPicker && (
          <div
            className="absolute top-full left-0 mt-1 w-48 rounded-lg
                       shadow-xl py-1 z-50"
            style={{
              backgroundColor: 'var(--bg-primary)',
              border: '1px solid var(--border)'
            }}
          >
            {availableTags.map((tag) => (
              <button
                key={tag.id}
                onClick={async () => {
                  await addTagToNote(selectedNote.id, tag.id)
                  setShowPicker(false)
                }}
                className="w-full text-left px-3 py-1.5 text-xs
                           hover:opacity-80"
                style={{ color: tag.color }}
              >
                {tag.name}
              </button>
            ))}
            <div
              className="border-t mt-1 pt-1 px-2"
              style={{ borderColor: 'var(--border)' }}
            >
              <div className="flex gap-1">
                <input
                  type="text"
                  value={newTagName}
                  onChange={(e) => setNewTagName(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleCreateAndAdd()}
                  placeholder="新标签..."
                  className="flex-1 px-2 py-1 rounded text-xs outline-none"
                  style={{
                    backgroundColor: 'var(--bg-secondary)',
                    color: 'var(--text-primary)'
                  }}
                />
                <button
                  onClick={handleCreateAndAdd}
                  className="px-2 py-1 rounded text-xs"
                  style={{
                    backgroundColor: 'var(--accent)',
                    color: '#FFFFFF'
                  }}
                >
                  +
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
