/**
 * @file src/main/ipc/note-handlers.ts
 * @description 笔记相关的 IPC 通信处理器
 *
 * 处理渲染进程发来的笔记 CRUD 请求，
 * 调用 note-repo 执行数据库操作并返回结果。
 *
 * IPC 通道命名规范：'note:操作名'
 *
 * @author zJotter zBustle
 * @created 2026-02-09
 */

import { ipcMain } from 'electron'
import * as noteRepo from '../database/repositories/note-repo'

/**
 * 注册所有笔记相关的 IPC 处理器
 */
export function registerNoteHandlers(): void {
  /** 获取指定笔记本下的笔记列表 */
  ipcMain.handle('note:getByNotebook', (_event, notebookId: string) => {
    return noteRepo.getNotesByNotebook(notebookId)
  })

  /** 根据 ID 获取单条笔记 */
  ipcMain.handle('note:getById', (_event, id: string) => {
    return noteRepo.getNoteById(id)
  })

  /** 创建新笔记 */
  ipcMain.handle('note:create', (_event, notebookId: string) => {
    return noteRepo.createNote(notebookId)
  })

  /** 更新笔记内容（标题和正文） */
  ipcMain.handle(
    'note:update',
    (_event, id: string, title: string, body: string) => {
      return noteRepo.updateNote(id, title, body)
    }
  )

  /** 将笔记移入回收站 */
  ipcMain.handle('note:trash', (_event, id: string) => {
    noteRepo.trashNote(id)
  })

  /** 永久删除笔记 */
  ipcMain.handle('note:delete', (_event, id: string) => {
    return noteRepo.deleteNote(id)
  })

  /** 按标题搜索笔记 */
  ipcMain.handle('note:search', (_event, query: string) => {
    return noteRepo.searchNotes(query)
  })

  /** 获取回收站中的笔记 */
  ipcMain.handle('note:getTrashed', () => {
    return noteRepo.getTrashedNotes()
  })

  /** 从回收站恢复笔记 */
  ipcMain.handle('note:restore', (_event, id: string) => {
    noteRepo.restoreNote(id)
  })

  /** 移动笔记到另一个笔记本 */
  ipcMain.handle(
    'note:move',
    (_event, id: string, notebookId: string) => {
      return noteRepo.moveNote(id, notebookId)
    }
  )

  /** 切换笔记置顶状态 */
  ipcMain.handle('note:togglePin', (_event, id: string) => {
    return noteRepo.togglePinNote(id)
  })
}
