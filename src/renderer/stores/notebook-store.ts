/**
 * @file src/renderer/stores/notebook-store.ts
 * @description 笔记本状态管理（Zustand Store）
 *
 * 管理笔记本列表的加载、创建、更新、删除等状态。
 * 通过 window.api 与主进程通信获取/修改数据。
 *
 * @author zJotter zBustle
 * @created 2026-02-09
 */

import { create } from 'zustand'
import type { Notebook } from '../types'

/** 笔记本 Store 状态接口 */
interface NotebookState {
  /** 所有笔记本列表 */
  notebooks: Notebook[]
  /** 当前选中的笔记本 ID */
  selectedNotebookId: string | null
  /** 是否正在加载 */
  loading: boolean

  /** 从数据库加载所有笔记本 */
  loadNotebooks: () => Promise<void>
  /** 选中指定笔记本 */
  selectNotebook: (id: string) => void
  /** 创建新笔记本 */
  createNotebook: (title: string, parentId?: string) => Promise<Notebook>
  /** 更新笔记本标题 */
  updateNotebook: (id: string, title: string) => Promise<void>
  /** 删除笔记本 */
  deleteNotebook: (id: string) => Promise<void>
}

/**
 * 笔记本 Zustand Store
 * 使用 create 函数创建，自动支持 React 组件的响应式更新
 */
export const useNotebookStore = create<NotebookState>((set, get) => ({
  notebooks: [],
  selectedNotebookId: null,
  loading: false,

  loadNotebooks: async () => {
    set({ loading: true })
    const notebooks = await window.api.getAllNotebooks()
    set({ notebooks, loading: false })

    /**
     * 如果没有选中的笔记本，自动选中第一个
     * 确保用户打开应用时总有一个笔记本被选中
     */
    if (!get().selectedNotebookId && notebooks.length > 0) {
      set({ selectedNotebookId: notebooks[0].id })
    }
  },

  selectNotebook: (id: string) => {
    set({ selectedNotebookId: id })
  },

  createNotebook: async (title: string, parentId?: string) => {
    const notebook = await window.api.createNotebook(title, parentId)
    /* 创建后重新加载列表并选中新笔记本 */
    await get().loadNotebooks()
    set({ selectedNotebookId: notebook.id })
    return notebook
  },

  updateNotebook: async (id: string, title: string) => {
    await window.api.updateNotebook(id, title)
    await get().loadNotebooks()
  },

  deleteNotebook: async (id: string) => {
    const success = await window.api.deleteNotebook(id)
    if (success) {
      await get().loadNotebooks()
      /* 如果删除的是当前选中的笔记本，切换到第一个 */
      if (get().selectedNotebookId === id) {
        const notebooks = get().notebooks
        set({ selectedNotebookId: notebooks.length > 0 ? notebooks[0].id : null })
      }
    }
  }
}))
