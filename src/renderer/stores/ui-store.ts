/**
 * @file src/renderer/stores/ui-store.ts
 * @description UI 状态管理（Zustand Store）
 *
 * 管理界面相关的临时状态，如：
 * - 侧边栏展开/折叠
 * - 搜索关键词
 * - 对话框显示状态
 * - 当前视图模式（笔记/回收站）
 * - 右键菜单状态
 *
 * @author zJotter zBustle
 * @created 2026-02-09
 */

import { create } from 'zustand'

/** 侧边栏视图模式 */
export type SidebarView = 'notebooks' | 'trash' | 'tags'

/** 右键菜单项 */
export interface ContextMenuItem {
  label: string
  danger?: boolean
  separator?: boolean
  action: string
}

/** 右键菜单状态 */
interface ContextMenuState {
  visible: boolean
  x: number
  y: number
  targetId: string
  targetType: 'note' | 'notebook' | null
  items: ContextMenuItem[]
}

interface UIState {
  sidebarOpen: boolean
  searchQuery: string
  showNewNotebookDialog: boolean
  /** 当前侧边栏视图 */
  sidebarView: SidebarView
  /** 右键菜单状态 */
  contextMenu: ContextMenuState
  /** 是否显示移动笔记对话框 */
  showMoveNoteDialog: boolean
  /** 是否显示重命名笔记本对话框 */
  showRenameNotebookDialog: boolean
  /** 重命名目标笔记本 ID */
  renameNotebookId: string | null
  /** 是否显示偏好设置 */
  showPreferences: boolean
  /** 标签面板是否展开 */
  tagPanelOpen: boolean

  toggleSidebar: () => void
  setSearchQuery: (query: string) => void
  setShowNewNotebookDialog: (show: boolean) => void
  setSidebarView: (view: SidebarView) => void
  showContextMenu: (x: number, y: number, targetId: string, targetType: 'note' | 'notebook', items: ContextMenuItem[]) => void
  hideContextMenu: () => void
  setShowMoveNoteDialog: (show: boolean) => void
  setShowRenameNotebookDialog: (show: boolean, notebookId?: string) => void
  setShowPreferences: (show: boolean) => void
  toggleTagPanel: () => void
}

export const useUIStore = create<UIState>((set) => ({
  sidebarOpen: true,
  searchQuery: '',
  showNewNotebookDialog: false,
  sidebarView: 'notebooks',
  contextMenu: { visible: false, x: 0, y: 0, targetId: '', targetType: null, items: [] },
  showMoveNoteDialog: false,
  showRenameNotebookDialog: false,
  renameNotebookId: null,
  showPreferences: false,
  tagPanelOpen: true,

  toggleSidebar: () => {
    set((state) => ({ sidebarOpen: !state.sidebarOpen }))
  },

  setSearchQuery: (query: string) => {
    set({ searchQuery: query })
  },

  setShowNewNotebookDialog: (show: boolean) => {
    set({ showNewNotebookDialog: show })
  },

  setSidebarView: (view: SidebarView) => {
    set({ sidebarView: view })
  },

  showContextMenu: (x, y, targetId, targetType, items) => {
    set({ contextMenu: { visible: true, x, y, targetId, targetType, items } })
  },

  hideContextMenu: () => {
    set({ contextMenu: { visible: false, x: 0, y: 0, targetId: '', targetType: null, items: [] } })
  },

  setShowMoveNoteDialog: (show: boolean) => {
    set({ showMoveNoteDialog: show })
  },

  setShowRenameNotebookDialog: (show: boolean, notebookId?: string) => {
    set({ showRenameNotebookDialog: show, renameNotebookId: notebookId || null })
  },

  setShowPreferences: (show: boolean) => {
    set({ showPreferences: show })
  },

  toggleTagPanel: () => {
    set((state) => ({ tagPanelOpen: !state.tagPanelOpen }))
  }
}))
