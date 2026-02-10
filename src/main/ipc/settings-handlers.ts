/**
 * @file src/main/ipc/settings-handlers.ts
 * @description 设置相关的 IPC 通信处理器
 *
 * 处理渲染进程发来的设置读写请求。
 * IPC 通道命名规范：'settings:操作名'
 *
 * @author zJotter zBustle
 * @created 2026-02-09
 */

import { ipcMain, app } from 'electron'
import { join } from 'path'
import * as settingsRepo from '../database/repositories/settings-repo'

/**
 * 注册所有设置相关的 IPC 处理器
 */
export function registerSettingsHandlers(): void {
  /** 获取单个设置项 */
  ipcMain.handle(
    'settings:get',
    (_event, key: string, defaultValue?: string) => {
      return settingsRepo.getSetting(key, defaultValue)
    }
  )

  /** 设置/更新设置项 */
  ipcMain.handle(
    'settings:set',
    (_event, key: string, value: string) => {
      settingsRepo.setSetting(key, value)
    }
  )

  /** 获取所有设置项 */
  ipcMain.handle('settings:getAll', () => {
    return settingsRepo.getAllSettings()
  })

  /** 获取数据库文件路径 */
  ipcMain.handle('settings:getDbPath', () => {
    return join(app.getPath('userData'), 'zjotter.db')
  })
}
