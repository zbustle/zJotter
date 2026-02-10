/**
 * @file src/main/database/repositories/note-repo.ts
 * @description 笔记数据访问层（Repository）
 *
 * 封装所有笔记相关的数据库 CRUD 操作，包括：
 * - 按笔记本查询笔记列表
 * - 创建、更新、删除笔记
 * - 笔记置顶和回收站管理
 * - 按标题搜索笔记
 *
 * @author zJotter zBustle
 * @created 2026-02-09
 */

import { getDatabase } from '../connection'
import { v4 as uuidv4 } from 'uuid'

/** 笔记数据结构 */
export interface Note {
  /** UUID 唯一标识 */
  id: string
  /** 笔记标题 */
  title: string
  /** Markdown 正文内容 */
  body: string
  /** 所属笔记本 ID */
  notebook_id: string
  /** 是否置顶（0=否, 1=是） */
  is_pinned: number
  /** 是否在回收站（0=否, 1=是） */
  is_trashed: number
  /** 排序权重 */
  sort_order: number
  /** 创建时间 */
  created_at: string
  /** 最后更新时间 */
  updated_at: string
}

/**
 * 获取指定笔记本下的所有笔记
 * 置顶笔记排在前面，其余按更新时间倒序
 *
 * @param notebookId - 笔记本 UUID
 * @returns 笔记数组
 */
export function getNotesByNotebook(notebookId: string): Note[] {
  const db = getDatabase()
  return db.prepare(`
    SELECT * FROM notes
    WHERE notebook_id = ? AND is_trashed = 0
    ORDER BY is_pinned DESC, updated_at DESC
  `).all(notebookId) as Note[]
}

/**
 * 根据 ID 获取单条笔记
 *
 * @param id - 笔记 UUID
 * @returns 笔记对象，不存在则返回 undefined
 */
export function getNoteById(id: string): Note | undefined {
  const db = getDatabase()
  return db.prepare('SELECT * FROM notes WHERE id = ?')
    .get(id) as Note | undefined
}

/**
 * 创建新笔记
 *
 * @param notebookId - 所属笔记本 UUID
 * @param title - 笔记标题（默认为空）
 * @param body - Markdown 正文（默认为空）
 * @returns 新创建的笔记对象
 */
export function createNote(
  notebookId: string,
  title: string = '',
  body: string = ''
): Note {
  const db = getDatabase()
  const id = uuidv4()

  db.prepare(`
    INSERT INTO notes (id, title, body, notebook_id)
    VALUES (?, ?, ?, ?)
  `).run(id, title, body, notebookId)

  return getNoteById(id)!
}

/**
 * 更新笔记内容（标题和正文）
 * 同时更新 updated_at 时间戳，用于排序和同步
 *
 * @param id - 笔记 UUID
 * @param title - 新标题
 * @param body - 新正文
 * @returns 更新后的笔记对象
 */
export function updateNote(
  id: string,
  title: string,
  body: string
): Note | undefined {
  const db = getDatabase()
  db.prepare(`
    UPDATE notes SET title = ?, body = ?, updated_at = datetime('now')
    WHERE id = ?
  `).run(title, body, id)

  return getNoteById(id)
}

/**
 * 将笔记移入回收站（软删除）
 * 不会真正删除数据，用户可以从回收站恢复
 *
 * @param id - 笔记 UUID
 */
export function trashNote(id: string): void {
  const db = getDatabase()
  db.prepare(`
    UPDATE notes SET is_trashed = 1, updated_at = datetime('now')
    WHERE id = ?
  `).run(id)
}

/**
 * 永久删除笔记（从数据库中移除）
 *
 * @param id - 笔记 UUID
 * @returns 是否删除成功
 */
export function deleteNote(id: string): boolean {
  const db = getDatabase()
  const result = db.prepare('DELETE FROM notes WHERE id = ?').run(id)
  return result.changes > 0
}

/**
 * 按标题搜索笔记
 * 使用 LIKE 模糊匹配，不区分大小写
 *
 * @param query - 搜索关键词
 * @returns 匹配的笔记数组
 */
export function searchNotes(query: string): Note[] {
  const db = getDatabase()
  return db.prepare(`
    SELECT * FROM notes
    WHERE title LIKE ? AND is_trashed = 0
    ORDER BY updated_at DESC
  `).all(`%${query}%`) as Note[]
}

/**
 * 获取回收站中的所有笔记
 *
 * @returns 已删除的笔记数组
 */
export function getTrashedNotes(): Note[] {
  const db = getDatabase()
  return db.prepare(`
    SELECT * FROM notes
    WHERE is_trashed = 1
    ORDER BY updated_at DESC
  `).all() as Note[]
}

/**
 * 从回收站恢复笔记
 *
 * @param id - 笔记 UUID
 */
export function restoreNote(id: string): void {
  const db = getDatabase()
  db.prepare(`
    UPDATE notes SET is_trashed = 0, updated_at = datetime('now')
    WHERE id = ?
  `).run(id)
}

/**
 * 移动笔记到另一个笔记本
 *
 * @param id - 笔记 UUID
 * @param notebookId - 目标笔记本 UUID
 * @returns 更新后的笔记对象
 */
export function moveNote(id: string, notebookId: string): Note | undefined {
  const db = getDatabase()
  db.prepare(`
    UPDATE notes SET notebook_id = ?, updated_at = datetime('now')
    WHERE id = ?
  `).run(notebookId, id)
  return getNoteById(id)
}

/**
 * 切换笔记置顶状态
 *
 * @param id - 笔记 UUID
 * @returns 更新后的笔记对象
 */
export function togglePinNote(id: string): Note | undefined {
  const db = getDatabase()
  db.prepare(`
    UPDATE notes SET is_pinned = CASE WHEN is_pinned = 0 THEN 1 ELSE 0 END,
    updated_at = datetime('now')
    WHERE id = ?
  `).run(id)
  return getNoteById(id)
}
