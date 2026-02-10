/**
 * @file src/renderer/stores/tag-store.ts
 * @description 标签状态管理（Zustand Store）
 *
 * 管理标签列表和笔记-标签关联。
 *
 * @author zJotter zBustle
 * @created 2026-02-09
 */

import { create } from 'zustand'
import type { Tag } from '../types'

interface TagState {
  tags: Tag[]
  /** 当前选中笔记的标签 */
  noteTags: Tag[]

  loadTags: () => Promise<void>
  createTag: (name: string, color?: string) => Promise<Tag>
  deleteTag: (id: string) => Promise<void>
  loadNoteTags: (noteId: string) => Promise<void>
  addTagToNote: (noteId: string, tagId: string) => Promise<void>
  removeTagFromNote: (noteId: string, tagId: string) => Promise<void>
  clearNoteTags: () => void
}

export const useTagStore = create<TagState>((set, get) => ({
  tags: [],
  noteTags: [],

  loadTags: async () => {
    const tags = await window.api.getAllTags()
    set({ tags })
  },

  createTag: async (name: string, color?: string) => {
    const tag = await window.api.createTag(name, color)
    await get().loadTags()
    return tag
  },

  deleteTag: async (id: string) => {
    await window.api.deleteTag(id)
    await get().loadTags()
  },

  loadNoteTags: async (noteId: string) => {
    const noteTags = await window.api.getTagsByNote(noteId)
    set({ noteTags })
  },

  addTagToNote: async (noteId: string, tagId: string) => {
    await window.api.addTagToNote(noteId, tagId)
    await get().loadNoteTags(noteId)
  },

  removeTagFromNote: async (noteId: string, tagId: string) => {
    await window.api.removeTagFromNote(noteId, tagId)
    await get().loadNoteTags(noteId)
  },

  clearNoteTags: () => {
    set({ noteTags: [] })
  }
}))
