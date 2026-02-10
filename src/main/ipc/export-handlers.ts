/**
 * @file src/main/ipc/export-handlers.ts
 * @description 导入/导出相关的 IPC 通信处理器
 *
 * 支持：
 * - 导出单个笔记为 .md 文件
 * - 批量导入 .md 文件为笔记
 *
 * @author zJotter zBustle
 * @created 2026-02-09
 */

import { ipcMain, dialog, BrowserWindow } from 'electron'
import { writeFileSync, readFileSync } from 'fs'
import { basename } from 'path'
import * as noteRepo from '../database/repositories/note-repo'

export function registerExportHandlers(): void {
  /** 导出笔记为 Markdown 文件 */
  ipcMain.handle(
    'export:noteToMd',
    async (_event, noteId: string) => {
      const note = noteRepo.getNoteById(noteId)
      if (!note) return false

      const win = BrowserWindow.getFocusedWindow()
      if (!win) return false

      const fileName = (note.title || '无标题') + '.md'
      const result = await dialog.showSaveDialog(win, {
        title: '导出笔记',
        defaultPath: fileName,
        filters: [{ name: 'Markdown', extensions: ['md'] }]
      })

      if (result.canceled || !result.filePath) return false

      const content = note.title
        ? `# ${note.title}\n\n${note.body}`
        : note.body

      writeFileSync(result.filePath, content, 'utf-8')
      return true
    }
  )

  /** 导入 Markdown 文件为笔记 */
  ipcMain.handle(
    'export:importMd',
    async (_event, notebookId: string) => {
      const win = BrowserWindow.getFocusedWindow()
      if (!win) return []

      const result = await dialog.showOpenDialog(win, {
        title: '导入 Markdown 文件',
        filters: [{ name: 'Markdown', extensions: ['md', 'markdown'] }],
        properties: ['openFile', 'multiSelections']
      })

      if (result.canceled || result.filePaths.length === 0) return []

      const imported: noteRepo.Note[] = []
      for (const filePath of result.filePaths) {
        const content = readFileSync(filePath, 'utf-8')
        const fileName = basename(filePath, '.md').replace('.markdown', '')

        /* 尝试从内容中提取标题（# 开头的第一行） */
        let title = fileName
        let body = content
        const match = content.match(/^#\s+(.+)\n/)
        if (match) {
          title = match[1].trim()
          body = content.slice(match[0].length).trim()
        }

        const note = noteRepo.createNote(notebookId, title, body)
        imported.push(note)
      }

      return imported
    }
  )
}
