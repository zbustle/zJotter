/**
 * @file theme-manager.ts
 * @description 主题管理器
 *
 * 负责主题的注册、切换和 CSS 变量应用。
 * 所有主题颜色通过 CSS 自定义属性注入到 :root，
 * Tailwind CSS 和组件样式通过 var(--xxx) 引用。
 *
 * @author zJotter zBustle
 * @created 2026-02-09
 */

import { Theme, ThemeColors } from '../../../types'
import { zjotterLight } from './zjotter-light'
import { zjotterDark } from './zjotter-dark'
import { materialOcean } from './material-ocean'
import { materialPalenight } from './material-palenight'
import { materialDarker } from './material-darker'
import { materialLighter } from './material-lighter'
import { roseLight } from './rose-light'
import { mintLight } from './mint-light'
import { sandLight } from './sand-light'

/** 所有内置主题的注册表 */
const themes: Map<string, Theme> = new Map()

/* 注册所有内置主题 */
const builtinThemes = [
  zjotterLight, zjotterDark,
  materialOcean, materialPalenight,
  materialDarker, materialLighter,
  roseLight, mintLight, sandLight
]
builtinThemes.forEach(t => themes.set(t.id, t))

/** 获取所有可用主题列表 */
export function getAllThemes(): Theme[] {
  return Array.from(themes.values())
}

/** 根据 ID 获取主题，不存在则返回默认浅色主题 */
export function getThemeById(id: string): Theme {
  return themes.get(id) || zjotterLight
}

/**
 * 应用主题到 DOM
 * 将主题颜色映射为 CSS 自定义属性
 *
 * @param themeId - 主题 ID
 * @param customAccent - 用户自定义强调色（可选）
 */
export function applyTheme(
  themeId: string,
  customAccent?: string
): void {
  const theme = getThemeById(themeId)
  const root = document.documentElement

  /* 设置主题属性，用于 Tailwind dark mode 和 CSS 选择器 */
  root.setAttribute('data-theme', theme.id)
  root.setAttribute('data-theme-type', theme.type)

  /* 将主题颜色映射为 CSS 变量 */
  const entries = Object.entries(theme.colors) as [keyof ThemeColors, string][]

  for (const [key, value] of entries) {
    /* camelCase 转 kebab-case: bgPrimary -> bg-primary */
    const cssVar = '--' + key.replace(/([A-Z])/g, '-$1').toLowerCase()

    /* 强调色支持用户自定义覆盖 */
    if (customAccent && key === 'accent') {
      root.style.setProperty(cssVar, customAccent)
    } else if (customAccent && key === 'accentLight') {
      root.style.setProperty(cssVar, customAccent + '1A')
    } else {
      root.style.setProperty(cssVar, value)
    }
  }

  console.log(`[zJotter] 主题已切换: ${theme.name}`)
}

/** 默认主题 ID */
export const DEFAULT_THEME_ID = 'zjotter-light'
