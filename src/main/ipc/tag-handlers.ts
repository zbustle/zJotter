/**
 * @file src/main/ipc/tag-handlers.ts
 * @description 标签相关的 IPC 通信处理器
 *
 * IPC 通道命名规范：'tag:操作名'
 *
 * @author zJotter zBustle
 * @created 2026-02-09
 */

import { ipcMain } from 'electron'
import * as tagRepo from '../database/repositories/tag-repo'

export function registerTagHandlers(): void {
  /** 获取所有标签 */
  ipcMain.handle('tag:getAll', () => {
    return tagRepo.getAllTags()
  })

  /** 创建新标签 */
  ipcMain.handle(
    'tag:create',
    (_event, name: string, color?: string) => {
      return tagRepo.createTag(name, color)
    }
  )

  /** 删除标签 */
  ipcMain.handle('tag:delete', (_event, id: string) => {
    return tagRepo.deleteTag(id)
  })

  /** 获取笔记的标签 */
  ipcMain.handle('tag:getByNote', (_event, noteId: string) => {
    return tagRepo.getTagsByNote(noteId)
  })

  /** 给笔记添加标签 */
  ipcMain.handle(
    'tag:addToNote',
    (_event, noteId: string, tagId: string) => {
      tagRepo.addTagToNote(noteId, tagId)
    }
  )

  /** 从笔记移除标签 */
  ipcMain.handle(
    'tag:removeFromNote',
    (_event, noteId: string, tagId: string) => {
      tagRepo.removeTagFromNote(noteId, tagId)
    }
  )
}
