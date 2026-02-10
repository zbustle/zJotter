/**
 * @file src/renderer/stores/note-store.ts
 * @description 笔记状态管理（Zustand Store）
 *
 * 管理当前笔记本下的笔记列表、选中笔记、编辑状态等。
 * 支持自动保存、回收站、移动笔记、置顶等功能。
 *
 * @author zJotter zBustle
 * @created 2026-02-09
 */

import { create } from 'zustand'
import type { Note } from '../types'

interface NoteState {
  notes: Note[]
  selectedNote: Note | null
  loading: boolean
  saveStatus: 'idle' | 'saving' | 'saved'
  /** 回收站笔记列表 */
  trashedNotes: Note[]

  loadNotes: (notebookId: string) => Promise<void>
  selectNote: (id: string) => Promise<void>
  createNote: (notebookId: string) => Promise<Note>
  updateNote: (id: string, title: string, body: string) => Promise<void>
  trashNote: (id: string) => Promise<void>
  searchNotes: (query: string) => Promise<void>
  clearSelection: () => void
  /** 加载回收站笔记 */
  loadTrashedNotes: () => Promise<void>
  /** 从回收站恢复笔记 */
  restoreNote: (id: string) => Promise<void>
  /** 永久删除笔记 */
  deleteNotePermanently: (id: string) => Promise<void>
  /** 移动笔记到另一个笔记本 */
  moveNote: (id: string, notebookId: string) => Promise<void>
  /** 切换笔记置顶 */
  togglePinNote: (id: string) => Promise<void>
  /** 导出笔记为 Markdown */
  exportNote: (id: string) => Promise<boolean>
  /** 导入 Markdown 文件 */
  importNotes: (notebookId: string) => Promise<Note[]>
}

export const useNoteStore = create<NoteState>((set, get) => ({
  notes: [],
  selectedNote: null,
  loading: false,
  saveStatus: 'idle',
  trashedNotes: [],

  loadNotes: async (notebookId: string) => {
    set({ loading: true })
    const notes = await window.api.getNotesByNotebook(notebookId)
    set({ notes, loading: false })
  },

  selectNote: async (id: string) => {
    const note = await window.api.getNoteById(id)
    set({ selectedNote: note || null })
  },

  createNote: async (notebookId: string) => {
    const note = await window.api.createNote(notebookId)
    await get().loadNotes(notebookId)
    set({ selectedNote: note })
    return note
  },

  updateNote: async (id: string, title: string, body: string) => {
    set({ saveStatus: 'saving' })
    const updated = await window.api.updateNote(id, title, body)
    if (updated) {
      set({ selectedNote: updated, saveStatus: 'saved' })
      set((state) => ({
        notes: state.notes.map((n) =>
          n.id === id ? { ...n, title: updated.title, updated_at: updated.updated_at } : n
        )
      }))
    }
    setTimeout(() => set({ saveStatus: 'idle' }), 2000)
  },

  trashNote: async (id: string) => {
    await window.api.trashNote(id)
    set((state) => {
      const remaining = state.notes.filter((n) => n.id !== id)
      const selectedNote =
        state.selectedNote?.id === id
          ? remaining.length > 0
            ? remaining[0]
            : null
          : state.selectedNote
      return { notes: remaining, selectedNote }
    })
  },

  searchNotes: async (query: string) => {
    if (!query.trim()) return
    set({ loading: true })
    const notes = await window.api.searchNotes(query)
    set({ notes, loading: false })
  },

  clearSelection: () => {
    set({ selectedNote: null })
  },

  loadTrashedNotes: async () => {
    const trashedNotes = await window.api.getTrashedNotes()
    set({ trashedNotes })
  },

  restoreNote: async (id: string) => {
    await window.api.restoreNote(id)
    set((state) => ({
      trashedNotes: state.trashedNotes.filter((n) => n.id !== id)
    }))
  },

  deleteNotePermanently: async (id: string) => {
    await window.api.deleteNote(id)
    set((state) => ({
      trashedNotes: state.trashedNotes.filter((n) => n.id !== id)
    }))
  },

  moveNote: async (id: string, notebookId: string) => {
    await window.api.moveNote(id, notebookId)
    set((state) => {
      const remaining = state.notes.filter((n) => n.id !== id)
      const selectedNote =
        state.selectedNote?.id === id
          ? remaining.length > 0
            ? remaining[0]
            : null
          : state.selectedNote
      return { notes: remaining, selectedNote }
    })
  },

  togglePinNote: async (id: string) => {
    const updated = await window.api.togglePinNote(id)
    if (updated) {
      set((state) => ({
        notes: state.notes.map((n) =>
          n.id === id ? { ...n, is_pinned: updated.is_pinned } : n
        ).sort((a, b) => b.is_pinned - a.is_pinned),
        selectedNote: state.selectedNote?.id === id ? updated : state.selectedNote
      }))
    }
  },

  exportNote: async (id: string) => {
    return await window.api.exportNoteToMd(id)
  },

  importNotes: async (notebookId: string) => {
    const imported = await window.api.importMdFiles(notebookId)
    if (imported.length > 0) {
      await get().loadNotes(notebookId)
    }
    return imported
  }
}))
