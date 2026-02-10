/**
 * @file src/renderer/stores/settings-store.ts
 * @description 设置状态管理（Zustand Store）
 *
 * 管理应用设置，包括主题、外观、常规、笔记等。
 * 设置变更会自动持久化到 SQLite 数据库。
 *
 * @author zJotter zBustle
 * @created 2026-02-09
 */

import { create } from 'zustand'
import { DEFAULT_THEME_ID } from '../assets/styles/themes/theme-manager'

/** 设置 Store 状态接口 */
interface SettingsState {
  /** 当前主题 ID */
  themeId: string
  /** 用户自定义强调色（十六进制，如 #F97316） */
  accentColor: string | undefined
  /** 编辑器字体大小 */
  fontSize: number
  /** 编辑器字体 */
  fontFamily: string
  /** 显示托盘图标 */
  showTrayIcon: boolean
  /** 自动检查更新 */
  autoCheckUpdates: boolean
  /** 获取预发行版本 */
  preReleaseUpdates: boolean
  /** 自动上传崩溃报告 */
  autoCrashReport: boolean
  /** 自动配对括号/引号 */
  autoPairBrackets: boolean
  /** 保存地理位置信息 */
  saveGeolocation: boolean
  /** 缩小大尺寸图片 */
  resizeLargeImages: boolean
  /** 是否已加载设置 */
  loaded: boolean

  /** 从数据库加载所有设置 */
  loadSettings: () => Promise<void>
  /** 切换主题 */
  setTheme: (themeId: string) => Promise<void>
  /** 设置自定义强调色 */
  setAccentColor: (color: string) => Promise<void>
  /** 设置字体大小 */
  setFontSize: (size: number) => Promise<void>
  /** 设置字体 */
  setFontFamily: (family: string) => Promise<void>
  /** 通用设置更新 */
  updateSetting: (key: string, value: boolean) => Promise<void>
}

export const useSettingsStore = create<SettingsState>((set) => ({
  themeId: DEFAULT_THEME_ID,
  accentColor: undefined,
  fontSize: 15,
  fontFamily: 'system-ui',
  showTrayIcon: false,
  autoCheckUpdates: false,
  preReleaseUpdates: false,
  autoCrashReport: false,
  autoPairBrackets: true,
  saveGeolocation: false,
  resizeLargeImages: false,
  loaded: false,

  loadSettings: async () => {
    const settings = await window.api.getAllSettings()
    set({
      themeId: settings['theme'] || DEFAULT_THEME_ID,
      accentColor: settings['accentColor'] || undefined,
      fontSize: settings['fontSize'] ? parseInt(settings['fontSize']) : 15,
      fontFamily: settings['fontFamily'] || 'system-ui',
      showTrayIcon: settings['showTrayIcon'] === 'true',
      autoCheckUpdates: settings['autoCheckUpdates'] === 'true',
      preReleaseUpdates: settings['preReleaseUpdates'] === 'true',
      autoCrashReport: settings['autoCrashReport'] === 'true',
      autoPairBrackets: settings['autoPairBrackets'] !== 'false',
      saveGeolocation: settings['saveGeolocation'] === 'true',
      resizeLargeImages: settings['resizeLargeImages'] === 'true',
      loaded: true
    })
  },

  setTheme: async (themeId: string) => {
    set({ themeId })
    await window.api.setSetting('theme', themeId)
  },

  setAccentColor: async (color: string) => {
    set({ accentColor: color })
    await window.api.setSetting('accentColor', color)
  },

  setFontSize: async (size: number) => {
    set({ fontSize: size })
    await window.api.setSetting('fontSize', String(size))
  },

  setFontFamily: async (family: string) => {
    set({ fontFamily: family })
    await window.api.setSetting('fontFamily', family)
  },

  updateSetting: async (key: string, value: boolean) => {
    set({ [key]: value } as Partial<SettingsState>)
    await window.api.setSetting(key, String(value))
  }
}))
