/**
 * @file material-darker.ts
 * @description Material Darker 主题 - 接近纯黑，高对比度，OLED 友好
 * @author zJotter zBustle
 * @created 2026-02-09
 */
import { Theme } from '../../../types'

export const materialDarker: Theme = {
  id: 'material-darker',
  name: 'Material Darker',
  type: 'dark',
  colors: {
    bgPrimary: '#212121',
    bgSecondary: '#212121',
    bgSidebar: '#1A1A1A',
    bgTitlebar: '#1A1A1A',
    bgHover: '#2C2C2C',
    bgSelected: '#2A3D3B',
    textPrimary: '#EEFFFF',
    textSecondary: '#B0BEC5',
    textMuted: '#545454',
    accent: '#80CBC4',
    accentLight: '#1A2E2C',
    border: '#2A2A2A',
    success: '#C3E88D',
    warning: '#FFCB6B',
    danger: '#FF5370',
  }
}
