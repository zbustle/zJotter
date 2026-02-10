/**
 * @file mint-light.ts
 * @description Mint Light 浅色主题
 * 清新绿色薄荷强调色，清凉干净背景
 * @author zJotter zBustle
 * @created 2026-02-09
 */
import { Theme } from '../../../types'

export const mintLight: Theme = {
  id: 'mint-light',
  name: 'Mint Light',
  type: 'light',
  colors: {
    bgPrimary: '#FAFFFE',
    bgSecondary: '#EFF8F5',
    bgSidebar: '#E8F5F0',
    bgTitlebar: '#F3FAF7',
    bgHover: '#DFF0EA',
    bgSelected: '#D5EBE3',
    textPrimary: '#1A2B25',
    textSecondary: '#5E7A70',
    textMuted: '#94ADA3',
    accent: '#3DAA8C',
    accentLight: '#D5EBE3',
    border: '#CDDFD8',
    success: '#10B981',
    warning: '#F59E0B',
    danger: '#EF4444',
  }
}
