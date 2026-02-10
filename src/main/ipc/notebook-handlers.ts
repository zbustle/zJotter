/**
 * @file src/main/ipc/notebook-handlers.ts
 * @description 笔记本相关的 IPC 通信处理器
 *
 * 处理渲染进程发来的笔记本 CRUD 请求。
 * IPC 通道命名规范：'notebook:操作名'
 *
 * @author zJotter zBustle
 * @created 2026-02-09
 */

import { ipcMain } from 'electron'
import * as notebookRepo from '../database/repositories/notebook-repo'

/**
 * 注册所有笔记本相关的 IPC 处理器
 */
export function registerNotebookHandlers(): void {
  /** 获取所有笔记本列表 */
  ipcMain.handle('notebook:getAll', () => {
    return notebookRepo.getAllNotebooks()
  })

  /** 根据 ID 获取单个笔记本 */
  ipcMain.handle('notebook:getById', (_event, id: string) => {
    return notebookRepo.getNotebookById(id)
  })

  /** 创建新笔记本 */
  ipcMain.handle(
    'notebook:create',
    (_event, title: string, parentId?: string) => {
      return notebookRepo.createNotebook(title, parentId)
    }
  )

  /** 更新笔记本标题 */
  ipcMain.handle(
    'notebook:update',
    (_event, id: string, title: string) => {
      return notebookRepo.updateNotebook(id, title)
    }
  )

  /** 删除笔记本 */
  ipcMain.handle('notebook:delete', (_event, id: string) => {
    return notebookRepo.deleteNotebook(id)
  })
}
