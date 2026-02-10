/**
 * @file src/renderer/components/editor/ColorPicker.tsx
 * @description 颜色选择器下拉组件
 *
 * 提供 20 种预设颜色的网格选择，以及自定义颜色输入。
 * 以绝对定位下拉框形式展示，点击外部区域自动关闭。
 *
 * @author zJotter zBustle
 * @created 2026-02-09
 */

import { useEffect, useRef } from 'react'

interface ColorPickerProps {
  onSelect: (color: string) => void
  onClose: () => void
}

const PRESET_COLORS: { name: string; value: string }[] = [
  { name: '黑色', value: '#000000' },
  { name: '深灰', value: '#4A4A4A' },
  { name: '灰色', value: '#9B9B9B' },
  { name: '浅灰', value: '#D0D0D0' },
  { name: '白色', value: '#FFFFFF' },
  { name: '红色', value: '#E74C3C' },
  { name: '橙色', value: '#E67E22' },
  { name: '黄色', value: '#F1C40F' },
  { name: '绿色', value: '#2ECC71' },
  { name: '青色', value: '#1ABC9C' },
  { name: '蓝色', value: '#3498DB' },
  { name: '靛蓝', value: '#4B0082' },
  { name: '紫色', value: '#9B59B6' },
  { name: '粉色', value: '#FF69B4' },
  { name: '棕色', value: '#8B4513' },
  { name: '栗色', value: '#800000' },
  { name: '藏青', value: '#000080' },
  { name: '橄榄', value: '#808000' },
  { name: '珊瑚', value: '#FF7F50' },
  { name: '绯红', value: '#DC143C' },
]

export function ColorPicker({ onSelect, onClose }: ColorPickerProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  /* 点击外部区域时关闭 */
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        onClose()
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [onClose])

  return (
    <div
      ref={containerRef}
      className="absolute top-full left-0 mt-1 p-2 rounded shadow-lg z-50"
      style={{
        backgroundColor: 'var(--bg-primary)',
        border: '1px solid var(--border)',
        minWidth: '160px',
      }}
    >
      <div className="grid grid-cols-5 gap-1 mb-2">
        {PRESET_COLORS.map((color) => (
          <button
            key={color.value}
            title={color.name}
            onClick={() => onSelect(color.value)}
            className="w-6 h-6 rounded cursor-pointer transition-transform hover:scale-110"
            style={{
              backgroundColor: color.value,
              border:
                color.value === '#FFFFFF'
                  ? '1px solid var(--border)'
                  : '1px solid transparent',
            }}
          />
        ))}
      </div>

      <div
        className="pt-2 flex items-center gap-2"
        style={{ borderTop: '1px solid var(--border)' }}
      >
        <span
          className="text-xs whitespace-nowrap"
          style={{ color: 'var(--text-secondary)' }}
        >
          自定义
        </span>
        <input
          type="color"
          className="w-6 h-6 cursor-pointer border-0 p-0 bg-transparent"
          onChange={(e) => onSelect(e.target.value)}
          title="选择自定义颜色"
        />
      </div>
    </div>
  )
}
