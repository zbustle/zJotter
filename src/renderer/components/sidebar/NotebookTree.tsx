/**
 * @file src/renderer/components/sidebar/NotebookTree.tsx
 * @description 笔记本树形列表组件
 * @author zJotter zBustle
 * @created 2026-02-09
 */

import { useMemo } from 'react'
import { useNotebookStore } from '../../stores/notebook-store'
import { useUIStore } from '../../stores/ui-store'

/** 鲜艳亮色调色板，用于文件夹图标随机着色 */
const FOLDER_COLORS = [
  '#5B8DEF', '#E06C75', '#61AFEF', '#C678DD', '#56B6C2',
  '#E5C07B', '#98C379', '#D19A66', '#BE5046', '#7C3AED',
  '#F472B6', '#34D399', '#FB923C', '#A78BFA', '#38BDF8',
]

/** 根据字符串生成稳定的颜色索引 */
function getColorForId(id: string): string {
  let hash = 0
  for (let i = 0; i < id.length; i++) {
    hash = ((hash << 5) - hash + id.charCodeAt(i)) | 0
  }
  return FOLDER_COLORS[Math.abs(hash) % FOLDER_COLORS.length]
}

/** 彩色文件夹 SVG 图标 */
function FolderIcon({ color, open }: { color: string; open: boolean }) {
  if (open) {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
        <path
          d="M2 8V6a2 2 0 012-2h5l2 2h9a2 2 0 012 2v1"
          stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
        />
        <path
          d="M4 8h16a2 2 0 012 2l-1.5 8a2 2 0 01-2 2H5.5a2 2 0 01-2-2L2 10a2 2 0 012-2z"
          fill={color} fillOpacity="0.2" stroke={color} strokeWidth="1.5"
        />
      </svg>
    )
  }
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
      <path
        d="M4 4h5l2 2h9a2 2 0 012 2v10a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2z"
        fill={color} fillOpacity="0.15" stroke={color} strokeWidth="1.5"
        strokeLinecap="round" strokeLinejoin="round"
      />
      <path
        d="M2 10h20"
        stroke={color} strokeWidth="1.5" strokeOpacity="0.4"
      />
    </svg>
  )
}

export function NotebookTree() {
  const notebooks = useNotebookStore((s) => s.notebooks)
  const selectedId = useNotebookStore((s) => s.selectedNotebookId)
  const selectNotebook = useNotebookStore((s) => s.selectNotebook)
  const setShowRename = useUIStore((s) => s.setShowRenameNotebookDialog)
  const showContextMenu = useUIStore((s) => s.showContextMenu)

  /* 为每个笔记本生成稳定的颜色映射 */
  const colorMap = useMemo(() => {
    const map: Record<string, string> = {}
    notebooks.forEach((nb) => { map[nb.id] = getColorForId(nb.id) })
    return map
  }, [notebooks])

  const handleContextMenu = (e: React.MouseEvent, nbId: string) => {
    e.preventDefault()
    showContextMenu(e.clientX, e.clientY, nbId, 'notebook', [
      { label: '重命名', action: 'rename' },
      { label: '删除', action: 'delete', danger: true },
    ])
  }

  return (
    <div className="space-y-0.5">
      {notebooks.map((nb) => {
        const isSelected = selectedId === nb.id
        const color = colorMap[nb.id] || FOLDER_COLORS[0]

        return (
          <div
            key={nb.id}
            onClick={() => selectNotebook(nb.id)}
            onContextMenu={(e) => handleContextMenu(e, nb.id)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-md cursor-pointer
                       text-sm transition-colors"
            style={{
              backgroundColor: isSelected ? 'var(--bg-selected)' : 'transparent',
              color: isSelected ? 'var(--accent)' : 'var(--text-primary)',
              borderLeft: isSelected
                ? '2px solid var(--accent)'
                : '2px solid transparent',
            }}
          >
            <FolderIcon color={color} open={isSelected} />
            <span className="truncate">{nb.title}</span>
          </div>
        )
      })}
    </div>
  )
}
