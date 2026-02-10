/**
 * @file src/preload/index.ts
 * @description Electron 预加载脚本
 *
 * 通过 contextBridge 向渲染进程暴露安全的 API。
 * 渲染进程通过 window.api 访问这些方法，
 * 而不需要直接访问 Node.js 或 Electron API。
 *
 * 这是 Electron 安全模型的关键部分：
 * - contextIsolation: true 隔离了渲染进程的上下文
 * - 只暴露必要的 API，防止恶意代码访问系统资源
 *
 * @author zJotter zBustle
 * @created 2026-02-09
 */

import { contextBridge, ipcRenderer } from 'electron'

/**
 * 暴露给渲染进程的 API 接口
 * 渲染进程通过 window.api.xxx() 调用
 */
const api = {
  /* ==================== 笔记操作 ==================== */

  getNotesByNotebook: (notebookId: string) =>
    ipcRenderer.invoke('note:getByNotebook', notebookId),

  getNoteById: (id: string) =>
    ipcRenderer.invoke('note:getById', id),

  createNote: (notebookId: string) =>
    ipcRenderer.invoke('note:create', notebookId),

  updateNote: (id: string, title: string, body: string) =>
    ipcRenderer.invoke('note:update', id, title, body),

  trashNote: (id: string) =>
    ipcRenderer.invoke('note:trash', id),

  deleteNote: (id: string) =>
    ipcRenderer.invoke('note:delete', id),

  searchNotes: (query: string) =>
    ipcRenderer.invoke('note:search', query),

  getTrashedNotes: () =>
    ipcRenderer.invoke('note:getTrashed'),

  restoreNote: (id: string) =>
    ipcRenderer.invoke('note:restore', id),

  moveNote: (id: string, notebookId: string) =>
    ipcRenderer.invoke('note:move', id, notebookId),

  togglePinNote: (id: string) =>
    ipcRenderer.invoke('note:togglePin', id),

  /* ==================== 笔记本操作 ==================== */

  getAllNotebooks: () =>
    ipcRenderer.invoke('notebook:getAll'),

  getNotebookById: (id: string) =>
    ipcRenderer.invoke('notebook:getById', id),

  createNotebook: (title: string, parentId?: string) =>
    ipcRenderer.invoke('notebook:create', title, parentId),

  updateNotebook: (id: string, title: string) =>
    ipcRenderer.invoke('notebook:update', id, title),

  deleteNotebook: (id: string) =>
    ipcRenderer.invoke('notebook:delete', id),

  /* ==================== 标签操作 ==================== */

  getAllTags: () =>
    ipcRenderer.invoke('tag:getAll'),

  createTag: (name: string, color?: string) =>
    ipcRenderer.invoke('tag:create', name, color),

  deleteTag: (id: string) =>
    ipcRenderer.invoke('tag:delete', id),

  getTagsByNote: (noteId: string) =>
    ipcRenderer.invoke('tag:getByNote', noteId),

  addTagToNote: (noteId: string, tagId: string) =>
    ipcRenderer.invoke('tag:addToNote', noteId, tagId),

  removeTagFromNote: (noteId: string, tagId: string) =>
    ipcRenderer.invoke('tag:removeFromNote', noteId, tagId),

  /* ==================== 导入导出 ==================== */

  exportNoteToMd: (noteId: string) =>
    ipcRenderer.invoke('export:noteToMd', noteId),

  importMdFiles: (notebookId: string) =>
    ipcRenderer.invoke('export:importMd', notebookId),

  /* ==================== 设置操作 ==================== */

  getSetting: (key: string, defaultValue?: string) =>
    ipcRenderer.invoke('settings:get', key, defaultValue),

  setSetting: (key: string, value: string) =>
    ipcRenderer.invoke('settings:set', key, value),

  getAllSettings: () =>
    ipcRenderer.invoke('settings:getAll'),

  getDbPath: () =>
    ipcRenderer.invoke('settings:getDbPath'),

  /* ==================== 菜单事件监听 ==================== */

  onMenuEvent: (channel: string, callback: (...args: unknown[]) => void) => {
    ipcRenderer.on(channel, (_event, ...args) => callback(...args))
  }
}

contextBridge.exposeInMainWorld('api', api)

export type ZJotterAPI = typeof api
