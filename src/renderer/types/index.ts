/**
 * @file src/renderer/types/index.ts
 * @description 共享类型定义
 *
 * 定义渲染进程中使用的所有 TypeScript 类型，包括：
 * - 数据模型类型（Note, Notebook, Tag）
 * - 主题系统类型（Theme, ThemeColors）
 * - API 类型声明（window.api）
 *
 * @author zJotter zBustle
 * @created 2026-02-09
 */

/* ==================== 数据模型类型 ==================== */

/** 笔记数据类型 */
export interface Note {
  id: string
  title: string
  body: string
  notebook_id: string
  is_pinned: number
  is_trashed: number
  sort_order: number
  created_at: string
  updated_at: string
}

/** 笔记本数据类型 */
export interface Notebook {
  id: string
  title: string
  parent_id: string | null
  sort_order: number
  created_at: string
  updated_at: string
}

/** 标签数据类型 */
export interface Tag {
  id: string
  name: string
  color: string
  created_at: string
}

/* ==================== 主题系统类型 ==================== */

export type ThemeType = 'light' | 'dark'

export interface ThemeColors {
  bgPrimary: string
  bgSecondary: string
  bgSidebar: string
  bgTitlebar: string
  bgHover: string
  bgSelected: string
  textPrimary: string
  textSecondary: string
  textMuted: string
  accent: string
  accentLight: string
  border: string
  success: string
  warning: string
  danger: string
}

export interface Theme {
  id: string
  name: string
  type: ThemeType
  colors: ThemeColors
}

/* ==================== API 类型声明 ==================== */

declare global {
  interface Window {
    api: {
      /* 笔记操作 */
      getNotesByNotebook: (notebookId: string) => Promise<Note[]>
      getNoteById: (id: string) => Promise<Note | undefined>
      createNote: (notebookId: string) => Promise<Note>
      updateNote: (id: string, title: string, body: string) => Promise<Note | undefined>
      trashNote: (id: string) => Promise<void>
      deleteNote: (id: string) => Promise<boolean>
      searchNotes: (query: string) => Promise<Note[]>
      getTrashedNotes: () => Promise<Note[]>
      restoreNote: (id: string) => Promise<void>
      moveNote: (id: string, notebookId: string) => Promise<Note | undefined>
      togglePinNote: (id: string) => Promise<Note | undefined>
      /* 笔记本操作 */
      getAllNotebooks: () => Promise<Notebook[]>
      getNotebookById: (id: string) => Promise<Notebook | undefined>
      createNotebook: (title: string, parentId?: string) => Promise<Notebook>
      updateNotebook: (id: string, title: string) => Promise<Notebook | undefined>
      deleteNotebook: (id: string) => Promise<boolean>
      /* 标签操作 */
      getAllTags: () => Promise<Tag[]>
      createTag: (name: string, color?: string) => Promise<Tag>
      deleteTag: (id: string) => Promise<boolean>
      getTagsByNote: (noteId: string) => Promise<Tag[]>
      addTagToNote: (noteId: string, tagId: string) => Promise<void>
      removeTagFromNote: (noteId: string, tagId: string) => Promise<void>
      /* 导入导出 */
      exportNoteToMd: (noteId: string) => Promise<boolean>
      importMdFiles: (notebookId: string) => Promise<Note[]>
      /* 设置操作 */
      getSetting: (key: string, defaultValue?: string) => Promise<string>
      setSetting: (key: string, value: string) => Promise<void>
      getAllSettings: () => Promise<Record<string, string>>
      /* 菜单事件 */
      onMenuEvent: (channel: string, callback: (...args: unknown[]) => void) => void
    }
  }
}
