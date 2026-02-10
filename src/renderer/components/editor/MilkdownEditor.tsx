/**
 * @file src/renderer/components/editor/MilkdownEditor.tsx
 * @description WYSIWYG Markdown 编辑器组件
 *
 * 基于 Milkdown（ProseMirror + remark）实现所见即所得编辑。
 * 支持 CommonMark + GFM 语法、剪贴板、历史记录等。
 * 暴露编辑器实例供工具栏使用。
 *
 * @author zJotter zBustle
 * @created 2026-02-09
 */

import { useEffect, useRef, useCallback } from 'react'
import { Editor, rootCtx, defaultValueCtx, editorViewCtx, schemaCtx } from '@milkdown/core'
import { commonmark } from '@milkdown/preset-commonmark'
import { gfm } from '@milkdown/preset-gfm'
import { history } from '@milkdown/plugin-history'
import { clipboard } from '@milkdown/plugin-clipboard'
import { listener, listenerCtx } from '@milkdown/plugin-listener'
import { prism, prismConfig } from '@milkdown/plugin-prism'
import { refractor } from 'refractor'
import { toggleMark, wrapIn, setBlockType } from '@milkdown/prose/commands'
import { wrapInList } from '@milkdown/prose/schema-list'
import { useNoteStore } from '../../stores/note-store'

interface MilkdownEditorProps {
  onEditorReady?: (instance: Editor | null) => void
}

export function MilkdownEditor({ onEditorReady }: MilkdownEditorProps) {
  const selectedNote = useNoteStore((s) => s.selectedNote)
  const updateNote = useNoteStore((s) => s.updateNote)
  const editorRef = useRef<HTMLDivElement>(null)
  const editorInstanceRef = useRef<Editor | null>(null)
  const timerRef = useRef<ReturnType<typeof setTimeout>>()
  const noteIdRef = useRef<string>('')
  const selectedNoteRef = useRef(selectedNote)
  const updateNoteRef = useRef(updateNote)
  const mountedRef = useRef(true)
  const onEditorReadyRef = useRef(onEditorReady)
  selectedNoteRef.current = selectedNote
  updateNoteRef.current = updateNote
  onEditorReadyRef.current = onEditorReady

  /** 执行格式化命令 */
  const execFormat = useCallback((command: string) => {
    const editor = editorInstanceRef.current
    if (!editor) return

    try {
      editor.action((ctx) => {
        const view = ctx.get(editorViewCtx)
        const schema = ctx.get(schemaCtx)
        const { state, dispatch } = view

        switch (command) {
          case 'bold':
            if (schema.marks.strong) toggleMark(schema.marks.strong)(state, dispatch)
            break
          case 'italic':
            if (schema.marks.emphasis) toggleMark(schema.marks.emphasis)(state, dispatch)
            break
          case 'strikethrough':
            if (schema.marks.strikethrough) toggleMark(schema.marks.strikethrough)(state, dispatch)
            break
          case 'code':
            if (schema.marks.inlineCode) toggleMark(schema.marks.inlineCode)(state, dispatch)
            break
          case 'highlight':
            /* 高亮使用加粗+斜体组合作为视觉标记（无原生 highlight mark） */
            if (schema.marks.strong) toggleMark(schema.marks.strong)(state, dispatch)
            break
          case 'link': {
            if (schema.marks.link) {
              const url = window.prompt('输入链接地址:', 'https://')
              if (url) toggleMark(schema.marks.link, { href: url })(state, dispatch)
            }
            break
          }
          default:
            /* 处理 textColor:xxx 命令 */
            if (command.startsWith('textColor:')) {
              const color = command.slice('textColor:'.length)
              const { from, to } = state.selection
              if (from !== to) {
                const tr = state.tr
                const selectedText = state.doc.textBetween(from, to)
                /* 用带颜色的 HTML 包裹选中文本（Milkdown 会保留 inline HTML） */
                const coloredHtml = schema.text(`<span style="color:${color}">${selectedText}</span>`)
                tr.replaceWith(from, to, coloredHtml)
                dispatch(tr)
              }
              break
            }
          case 'heading1':
          case 'heading2':
          case 'heading3':
          case 'heading4':
          case 'heading5':
          case 'heading6': {
            const level = parseInt(command.replace('heading', ''))
            if (schema.nodes.heading) setBlockType(schema.nodes.heading, { level })(state, dispatch)
            break
          }
          case 'paragraph':
            if (schema.nodes.paragraph) setBlockType(schema.nodes.paragraph)(state, dispatch)
            break
          case 'bulletList':
            if (schema.nodes.bullet_list) wrapInList(schema.nodes.bullet_list)(state, dispatch)
            break
          case 'orderedList':
            if (schema.nodes.ordered_list) wrapInList(schema.nodes.ordered_list)(state, dispatch)
            break
          case 'taskList':
            if (schema.nodes.bullet_list) wrapInList(schema.nodes.bullet_list)(state, dispatch)
            break
          case 'codeBlock':
            if (schema.nodes.code_block) setBlockType(schema.nodes.code_block)(state, dispatch)
            break
          case 'blockquote':
            if (schema.nodes.blockquote) wrapIn(schema.nodes.blockquote)(state, dispatch)
            break
          case 'hr':
            if (schema.nodes.hr) {
              const { $from } = state.selection
              dispatch(state.tr.replaceWith($from.pos, $from.pos, schema.nodes.hr.create()))
            }
            break
          case 'table':
            if (schema.nodes.table) {
              try {
                const hc = () => schema.nodes.table_header.createAndFill()!
                const dc = () => schema.nodes.table_cell.createAndFill()!
                const hRow = schema.nodes.table_row.create(null, [hc(), hc(), hc()])
                const dRow1 = schema.nodes.table_row.create(null, [dc(), dc(), dc()])
                const dRow2 = schema.nodes.table_row.create(null, [dc(), dc(), dc()])
                const table = schema.nodes.table.create(null, [hRow, dRow1, dRow2])
                const { $from } = state.selection
                dispatch(state.tr.replaceWith($from.pos, $from.pos, table))
              } catch { /* table schema may not be available */ }
            }
            break
        }

        view.focus()
      })
    } catch {
      /* editor may not be ready */
    }
  }, [])

  /* 监听工具栏格式化事件（CustomEvent from EditorToolbar） */
  useEffect(() => {
    const handler = (e: Event) => {
      const cmd = (e as CustomEvent<string>).detail
      if (cmd) execFormat(cmd)
    }
    window.addEventListener('editor:format', handler)
    return () => window.removeEventListener('editor:format', handler)
  }, [execFormat])

  /* 监听菜单格式化事件 */
  useEffect(() => {
    const formatCommands: Record<string, string> = {
      'menu:format-bold': 'bold',
      'menu:format-italic': 'italic',
      'menu:format-strikethrough': 'strikethrough',
      'menu:format-code': 'code',
      'menu:format-highlight': 'highlight',
      'menu:format-link': 'link'
    }

    Object.entries(formatCommands).forEach(([channel, cmd]) => {
      window.api.onMenuEvent(channel, () => execFormat(cmd))
    })
  }, [execFormat])

  /* 当选中笔记变化时，重建编辑器 */
  useEffect(() => {
    if (!editorRef.current || !selectedNote) return
    if (noteIdRef.current === selectedNote.id) return
    noteIdRef.current = selectedNote.id

    if (editorInstanceRef.current) {
      editorInstanceRef.current.destroy()
      editorInstanceRef.current = null
      onEditorReadyRef.current?.(null)
    }

    editorRef.current.innerHTML = ''

    let cancelled = false

    const initEditor = async () => {
      if (!editorRef.current) return

      const editor = await Editor.make()
        .config((ctx) => {
          ctx.set(rootCtx, editorRef.current!)
          ctx.set(defaultValueCtx, selectedNote.body || '')
          ctx.get(listenerCtx).markdownUpdated((_ctx, markdown) => {
            if (timerRef.current) clearTimeout(timerRef.current)
            timerRef.current = setTimeout(() => {
              const note = selectedNoteRef.current
              if (note) {
                updateNoteRef.current(note.id, note.title, markdown)
              }
            }, 1000)
          })
          ctx.set(prismConfig.key, {
            configureRefractor: () => refractor,
          })
        })
        .use(commonmark)
        .use(gfm)
        .use(history)
        .use(clipboard)
        .use(listener)
        .use(prism)
        .create()

      if (cancelled || !mountedRef.current) {
        editor.destroy()
        return
      }

      editorInstanceRef.current = editor
      onEditorReadyRef.current?.(editor)
    }

    initEditor()

    return () => {
      cancelled = true
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [selectedNote?.id])

  useEffect(() => {
    mountedRef.current = true
    return () => {
      mountedRef.current = false
      if (editorInstanceRef.current) {
        editorInstanceRef.current.destroy()
        editorInstanceRef.current = null
        onEditorReadyRef.current?.(null)
      }
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  return (
    <div
      ref={editorRef}
      className="milkdown-editor"
      style={{
        color: 'var(--text-primary)',
        caretColor: 'var(--accent)'
      }}
    />
  )
}

export type FormatCommand =
  | 'bold' | 'italic' | 'strikethrough' | 'code' | 'highlight' | 'link'
  | 'heading1' | 'heading2' | 'heading3' | 'heading4' | 'heading5' | 'heading6'
  | 'paragraph' | 'bulletList' | 'orderedList' | 'taskList'
  | 'codeBlock' | 'blockquote' | 'hr' | 'table'
