/**
 * @file zjotter-dark.ts
 * @description zJotter Dark 默认深色主题（Catppuccin Mocha 风格）
 * 深紫蓝背景，橙色强调色，护眼舒适
 * @author zJotter zBustle
 * @created 2026-02-09
 */
import { Theme } from '../../../types'

export const zjotterDark: Theme = {
  id: 'zjotter-dark',
  name: 'zJotter Dark',
  type: 'dark',
  colors: {
    bgPrimary: '#24243A',
    bgSecondary: '#1E1E2E',
    bgSidebar: '#181825',
    bgTitlebar: '#181825',
    bgHover: '#2A2A3C',
    bgSelected: '#1E2A3E',
    textPrimary: '#CDD6F4',
    textSecondary: '#A6ADC8',
    textMuted: '#6C7086',
    accent: '#89B4FA',
    accentLight: '#1E2A3E',
    border: '#313244',
    success: '#A6E3A1',
    warning: '#F9E2AF',
    danger: '#F38BA8',
  }
}
