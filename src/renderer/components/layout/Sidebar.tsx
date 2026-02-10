/**
 * @file src/renderer/components/layout/Sidebar.tsx
 * @description 左侧边栏组件
 *
 * 包含笔记本树形列表、回收站入口、标签入口。
 * 支持视图切换：笔记本 / 回收站 / 标签。
 *
 * @author zJotter zBustle
 * @created 2026-02-09
 */

import { useUIStore } from '../../stores/ui-store'
import { NotebookTree } from '../sidebar/NotebookTree'
import { NotebookDialog } from '../sidebar/NotebookDialog'
import { RenameNotebookDialog } from '../sidebar/RenameNotebookDialog'
import { TrashView } from './TrashView'

export function Sidebar() {
  const setShowDialog = useUIStore((s) => s.setShowNewNotebookDialog)
  const showDialog = useUIStore((s) => s.showNewNotebookDialog)
  const showRename = useUIStore((s) => s.showRenameNotebookDialog)
  const sidebarView = useUIStore((s) => s.sidebarView)
  const setSidebarView = useUIStore((s) => s.setSidebarView)

  return (
    <div className="flex flex-col h-full">
      {/* 视图切换按钮 */}
      <div
        className="flex items-center gap-1 px-3 pt-3 pb-1"
      >
        <button
          onClick={() => setSidebarView('notebooks')}
          className="px-2 py-1 rounded text-xs font-medium transition-opacity"
          style={{
            color: sidebarView === 'notebooks' ? 'var(--accent)' : 'var(--text-muted)',
            backgroundColor: sidebarView === 'notebooks' ? 'var(--bg-selected)' : 'transparent'
          }}
        >
          笔记本
        </button>
        <button
          onClick={() => setSidebarView('trash')}
          className="px-2 py-1 rounded text-xs font-medium transition-opacity"
          style={{
            color: sidebarView === 'trash' ? 'var(--accent)' : 'var(--text-muted)',
            backgroundColor: sidebarView === 'trash' ? 'var(--bg-selected)' : 'transparent'
          }}
        >
          回收站
        </button>
      </div>

      {sidebarView === 'notebooks' ? (
        <div className="flex flex-col flex-1 p-3 pt-1">
          <div className="flex items-center justify-between mb-3">
            <h2
              className="text-xs font-semibold uppercase tracking-wider"
              style={{ color: 'var(--text-secondary)' }}
            >
              笔记本
            </h2>
            <button
              onClick={() => setShowDialog(true)}
              className="w-6 h-6 flex items-center justify-center rounded
                         hover:opacity-80 text-sm font-bold"
              style={{ color: 'var(--accent)' }}
              title="新建笔记本"
            >
              +
            </button>
          </div>
          <div className="flex-1 overflow-y-auto">
            <NotebookTree />
          </div>
        </div>
      ) : (
        <TrashView />
      )}

      {showDialog && <NotebookDialog />}
      {showRename && <RenameNotebookDialog />}
    </div>
  )
}
