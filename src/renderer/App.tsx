/**
 * @file src/renderer/App.tsx
 * @description React 应用根组件
 *
 * 负责：
 * - 初始化主题系统
 * - 渲染主布局（AppLayout）
 * - 监听菜单事件
 *
 * @author zJotter zBustle
 * @created 2026-02-09
 */

import { useEffect } from 'react'
import { AppLayout } from './components/layout/AppLayout'
import { applyTheme, DEFAULT_THEME_ID } from './assets/styles/themes/theme-manager'
import { useSettingsStore } from './stores/settings-store'

/**
 * 应用根组件
 * 在挂载时初始化主题，并监听主题设置变化
 */
export default function App() {
  const themeId = useSettingsStore((s) => s.themeId)
  const accentColor = useSettingsStore((s) => s.accentColor)
  const fontSize = useSettingsStore((s) => s.fontSize)
  const fontFamily = useSettingsStore((s) => s.fontFamily)
  const loadSettings = useSettingsStore((s) => s.loadSettings)

  useEffect(() => {
    loadSettings()
  }, [loadSettings])

  useEffect(() => {
    applyTheme(themeId || DEFAULT_THEME_ID, accentColor)
  }, [themeId, accentColor])

  /* 字体大小和字体变化时更新 CSS 变量 */
  useEffect(() => {
    const root = document.documentElement
    root.style.setProperty('--editor-font-size', `${fontSize}px`)
    root.style.setProperty('--editor-font-family', fontFamily)
  }, [fontSize, fontFamily])

  return <AppLayout />
}
