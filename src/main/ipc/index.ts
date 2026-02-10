/**
 * @file src/main/ipc/index.ts
 * @description IPC 处理器注册中心
 *
 * 统一注册所有 IPC 通信处理器。
 * 在应用启动时由 main/index.ts 调用。
 *
 * @author zJotter zBustle
 * @created 2026-02-09
 */

import { registerNoteHandlers } from './note-handlers'
import { registerNotebookHandlers } from './notebook-handlers'
import { registerSettingsHandlers } from './settings-handlers'
import { registerTagHandlers } from './tag-handlers'
import { registerExportHandlers } from './export-handlers'

/**
 * 注册所有 IPC 处理器
 * 包括笔记、笔记本、设置、标签、导入导出五个模块的处理器
 */
export function registerAllHandlers(): void {
  registerNoteHandlers()
  registerNotebookHandlers()
  registerSettingsHandlers()
  registerTagHandlers()
  registerExportHandlers()
  console.log('[zJotter] 所有 IPC 处理器已注册')
}
