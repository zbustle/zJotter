/**
 * @file src/renderer/components/layout/AppLayout.tsx
 * @description 应用主布局组件（可调整宽度的三栏布局）
 * @author zJotter zBustle
 * @created 2026-02-09
 */

import { useEffect, useCallback, useRef, useState } from 'react'
import { Editor } from '@milkdown/core'
import { Sidebar } from './Sidebar'
import { NoteList } from './NoteList'
import { StatusBar } from './StatusBar'
import { NoteHeader } from '../editor/NoteHeader'
import { MilkdownEditor } from '../editor/MilkdownEditor'
import { EditorToolbar } from '../editor/EditorToolbar'
import { TagPanel } from '../editor/TagPanel'
import { MoveNoteDialog } from '../shared/MoveNoteDialog'
import { ContextMenu } from '../shared/ContextMenu'
import { SettingsDialog } from '../settings/SettingsDialog'
import { useNotebookStore } from '../../stores/notebook-store'
import { useNoteStore } from '../../stores/note-store'
import { useUIStore } from '../../stores/ui-store'

/** 拖拽分隔条 */
function ResizeHandle({ onMouseDown }: { onMouseDown: (e: React.MouseEvent) => void }) {
  return (
    <div
      onMouseDown={onMouseDown}
      className="shrink-0"
      style={{
        width: 4,
        cursor: 'col-resize',
        backgroundColor: 'transparent',
        transition: 'background-color 0.15s',
      }}
      onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'var(--accent)' }}
      onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent' }}
    />
  )
}

export function AppLayout() {
  const loadNotebooks = useNotebookStore((s) => s.loadNotebooks)
  const selectedNotebookId = useNotebookStore((s) => s.selectedNotebookId)
  const loadNotes = useNoteStore((s) => s.loadNotes)
  const selectedNote = useNoteStore((s) => s.selectedNote)
  const createNote = useNoteStore((s) => s.createNote)
  const trashNote = useNoteStore((s) => s.trashNote)
  const togglePinNote = useNoteStore((s) => s.togglePinNote)
  const exportNote = useNoteStore((s) => s.exportNote)
  const deleteNotebook = useNotebookStore((s) => s.deleteNotebook)
  const sidebarOpen = useUIStore((s) => s.sidebarOpen)
  const toggleSidebar = useUIStore((s) => s.toggleSidebar)
  const setShowNewNotebookDialog = useUIStore((s) => s.setShowNewNotebookDialog)
  const showMoveDialog = useUIStore((s) => s.showMoveNoteDialog)
  const setShowMoveDialog = useUIStore((s) => s.setShowMoveNoteDialog)
  const showPreferences = useUIStore((s) => s.showPreferences)
  const setShowPreferences = useUIStore((s) => s.setShowPreferences)
  const tagPanelOpen = useUIStore((s) => s.tagPanelOpen)
  const toggleTagPanel = useUIStore((s) => s.toggleTagPanel)
  const setShowRename = useUIStore((s) => s.setShowRenameNotebookDialog)

  const [editorInstance, setEditorInstance] = useState<Editor | null>(null)
  const [sidebarWidth, setSidebarWidth] = useState(220)
  const [noteListWidth, setNoteListWidth] = useState(280)
  const draggingRef = useRef<'sidebar' | 'noteList' | null>(null)

  useEffect(() => { loadNotebooks() }, [loadNotebooks])

  useEffect(() => {
    if (selectedNotebookId) loadNotes(selectedNotebookId)
  }, [selectedNotebookId, loadNotes])

  const formatRef = useRef<((cmd: string) => void) | null>(null)

  const handleFormat = useCallback((command: string) => {
    if (editorInstance) {
      window.dispatchEvent(new CustomEvent('editor:format', { detail: command }))
    }
  }, [editorInstance])

  /* 拖拽调整宽度 */
  const handleResizeStart = useCallback(
    (panel: 'sidebar' | 'noteList') => (e: React.MouseEvent) => {
      e.preventDefault()
      draggingRef.current = panel
      const startX = e.clientX
      const startW = panel === 'sidebar' ? sidebarWidth : noteListWidth

      const onMove = (ev: MouseEvent) => {
        const w = Math.max(140, Math.min(500, startW + ev.clientX - startX))
        if (panel === 'sidebar') setSidebarWidth(w)
        else setNoteListWidth(w)
      }
      const onUp = () => {
        draggingRef.current = null
        document.removeEventListener('mousemove', onMove)
        document.removeEventListener('mouseup', onUp)
        document.body.style.cursor = ''
        document.body.style.userSelect = ''
      }
      document.body.style.cursor = 'col-resize'
      document.body.style.userSelect = 'none'
      document.addEventListener('mousemove', onMove)
      document.addEventListener('mouseup', onUp)
    },
    [sidebarWidth, noteListWidth]
  )

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    const mod = e.metaKey || e.ctrlKey
    if (mod && e.key === 'n' && !e.shiftKey) {
      e.preventDefault()
      if (selectedNotebookId) createNote(selectedNotebookId)
    }
    if (mod && e.shiftKey && e.key === 'N') {
      e.preventDefault()
      setShowNewNotebookDialog(true)
    }
  }, [selectedNotebookId, createNote, setShowNewNotebookDialog])

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleKeyDown])

  const selectedNotebookIdRef = useRef(selectedNotebookId)
  selectedNotebookIdRef.current = selectedNotebookId

  useEffect(() => {
    window.api.onMenuEvent('menu:new-note', () => {
      if (selectedNotebookIdRef.current) createNote(selectedNotebookIdRef.current)
    })
    window.api.onMenuEvent('menu:new-notebook', () => setShowNewNotebookDialog(true))
    window.api.onMenuEvent('menu:open-preferences', () => setShowPreferences(true))
    window.api.onMenuEvent('menu:toggle-sidebar', () => toggleSidebar())
    window.api.onMenuEvent('menu:toggle-tags', () => toggleTagPanel())
  }, [])

  /* 右键菜单动作分发 */
  const handleContextAction = useCallback((action: string, targetId: string) => {
    switch (action) {
      /* 笔记本操作 */
      case 'rename': setShowRename(true, targetId); break
      case 'delete':
        if (confirm('删除笔记本及其所有笔记？')) deleteNotebook(targetId)
        break
      /* 笔记操作 */
      case 'togglePin': togglePinNote(targetId); break
      case 'move': setShowMoveDialog(true); break
      case 'export': exportNote(targetId); break
      case 'trash': trashNote(targetId); break
    }
  }, [setShowRename, deleteNotebook, togglePinNote, setShowMoveDialog, exportNote, trashNote])

  return (
    <div className="flex flex-col h-full">
      {/* 标题栏 */}
      <div
        className="titlebar-drag h-9 flex items-center px-4 shrink-0"
        style={{ backgroundColor: 'var(--bg-titlebar)' }}
      >
        <div className="w-20" />
        <span
          className="text-xs font-medium titlebar-no-drag"
          style={{ color: 'var(--text-secondary)' }}
        >
          zJotter
        </span>
      </div>

      {/* 主内容区域 - 可调整宽度 */}
      <div className="flex flex-1 overflow-hidden">
        {/* 侧边栏 */}
        {sidebarOpen && (
          <>
            <div
              className="shrink-0 overflow-y-auto border-r"
              style={{
                width: sidebarWidth,
                backgroundColor: 'var(--bg-sidebar)',
                borderColor: 'var(--border)',
              }}
            >
              <Sidebar />
            </div>
            <ResizeHandle onMouseDown={handleResizeStart('sidebar')} />
          </>
        )}

        {/* 笔记列表 */}
        <div
          className="shrink-0 overflow-y-auto border-r"
          style={{
            width: noteListWidth,
            backgroundColor: 'var(--bg-secondary)',
            borderColor: 'var(--border)',
          }}
        >
          <NoteList />
        </div>
        <ResizeHandle onMouseDown={handleResizeStart('noteList')} />

        {/* 编辑器区域 */}
        <div
          className="flex-1 flex flex-col overflow-hidden"
          style={{ backgroundColor: 'var(--bg-primary)' }}
        >
          {selectedNote ? (
            <>
              <NoteHeader />
              <EditorToolbar onFormat={handleFormat} />
              {tagPanelOpen && <TagPanel />}
              <div className="flex-1 overflow-y-auto px-5 py-3">
                <MilkdownEditor onEditorReady={setEditorInstance} />
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center" style={{ color: 'var(--text-muted)' }}>
                <p className="text-lg mb-2">选择一篇笔记开始编辑</p>
                <p className="text-sm">
                  Cmd/Ctrl+N 创建新笔记
                  &nbsp;|&nbsp;
                  Cmd+\ 切换侧边栏
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      <StatusBar />

      {showMoveDialog && <MoveNoteDialog />}
      {showPreferences && <SettingsDialog />}
      <ContextMenu onAction={handleContextAction} />
    </div>
  )
}
