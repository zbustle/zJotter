/**
 * @file zjotter-light.ts
 * @description zJotter Light 默认浅色主题
 * 微紫灰背景，橙色强调色，清爽明亮
 * @author zJotter zBustle
 * @created 2026-02-09
 */
import { Theme } from '../../../types'

export const zjotterLight: Theme = {
  id: 'zjotter-light',
  name: 'zJotter Light',
  type: 'light',
  colors: {
    bgPrimary: '#FFFFFF',
    bgSecondary: '#F5F5FA',
    bgSidebar: '#F0F0F5',
    bgTitlebar: '#F8F8FC',
    bgHover: '#F3F4F6',
    bgSelected: '#EBF1FD',
    textPrimary: '#1A1A2E',
    textSecondary: '#6B7280',
    textMuted: '#9CA3AF',
    accent: '#5B8DEF',
    accentLight: '#EBF1FD',
    border: '#E5E7EB',
    success: '#10B981',
    warning: '#F59E0B',
    danger: '#EF4444',
  }
}
