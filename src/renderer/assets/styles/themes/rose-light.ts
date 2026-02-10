/**
 * @file rose-light.ts
 * @description Rose Light 浅色主题
 * 温暖玫瑰粉色强调色，柔和暖色背景
 * @author zJotter zBustle
 * @created 2026-02-09
 */
import { Theme } from '../../../types'

export const roseLight: Theme = {
  id: 'rose-light',
  name: 'Rose Light',
  type: 'light',
  colors: {
    bgPrimary: '#FFFBFA',
    bgSecondary: '#FFF1EE',
    bgSidebar: '#FFEDE8',
    bgTitlebar: '#FFF5F3',
    bgHover: '#FFE4DE',
    bgSelected: '#FFE0D9',
    textPrimary: '#2D1B18',
    textSecondary: '#7C6560',
    textMuted: '#B09E99',
    accent: '#E8736C',
    accentLight: '#FFE0D9',
    border: '#F5D5CF',
    success: '#10B981',
    warning: '#F59E0B',
    danger: '#EF4444',
  }
}
