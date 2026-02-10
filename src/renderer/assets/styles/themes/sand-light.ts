/**
 * @file sand-light.ts
 * @description Sand Light 浅色主题
 * 温暖大地沙色强调色，暖中性背景
 * @author zJotter zBustle
 * @created 2026-02-09
 */
import { Theme } from '../../../types'

export const sandLight: Theme = {
  id: 'sand-light',
  name: 'Sand Light',
  type: 'light',
  colors: {
    bgPrimary: '#FEFCF9',
    bgSecondary: '#F7F3ED',
    bgSidebar: '#F2EDE5',
    bgTitlebar: '#FAF7F2',
    bgHover: '#EDE7DD',
    bgSelected: '#E8E0D4',
    textPrimary: '#2C2518',
    textSecondary: '#7A7060',
    textMuted: '#ADA395',
    accent: '#C49A6C',
    accentLight: '#E8E0D4',
    border: '#DDD5C9',
    success: '#10B981',
    warning: '#F59E0B',
    danger: '#EF4444',
  }
}
