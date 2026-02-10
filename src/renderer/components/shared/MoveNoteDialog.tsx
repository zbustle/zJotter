/**
 * @file src/renderer/components/shared/MoveNoteDialog.tsx
 * @description 移动笔记到其他笔记本的对话框
 * @author zJotter zBustle
 * @created 2026-02-09
 */

import { useNotebookStore } from '../../stores/notebook-store'
import { useNoteStore } from '../../stores/note-store'
import { useUIStore } from '../../stores/ui-store'

export function MoveNoteDialog() {
  const notebooks = useNotebookStore((s) => s.notebooks)
  const selectedNote = useNoteStore((s) => s.selectedNote)
  const moveNote = useNoteStore((s) => s.moveNote)
  const setShow = useUIStore((s) => s.setShowMoveNoteDialog)
  const selectedNotebookId = useNotebookStore((s) => s.selectedNotebookId)
  const loadNotes = useNoteStore((s) => s.loadNotes)

  const handleMove = async (notebookId: string) => {
    if (selectedNote) {
      await moveNote(selectedNote.id, notebookId)
      if (selectedNotebookId) {
        await loadNotes(selectedNotebookId)
      }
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
          移动笔记到...
        </h3>
        <div className="space-y-1 max-h-60 overflow-y-auto">
          {notebooks
            .filter((nb) => nb.id !== selectedNote?.notebook_id)
            .map((nb) => (
              <button
                key={nb.id}
                onClick={() => handleMove(nb.id)}
                className="w-full text-left px-3 py-2 rounded-md text-sm
                           transition-colors"
                style={{ color: 'var(--text-primary)' }}
                onMouseEnter={(e) => {
                  (e.target as HTMLElement).style.backgroundColor = 'var(--bg-hover)'
                }}
                onMouseLeave={(e) => {
                  (e.target as HTMLElement).style.backgroundColor = 'transparent'
                }}
              >
                {nb.title}
              </button>
            ))}
        </div>
        <div className="flex justify-end mt-4">
          <button
            onClick={() => setShow(false)}
            className="px-4 py-1.5 rounded-md text-sm"
            style={{ color: 'var(--text-secondary)' }}
          >
            取消
          </button>
        </div>
      </div>
    </div>
  )
}
