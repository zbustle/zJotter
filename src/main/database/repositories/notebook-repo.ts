/**
 * @file src/main/database/repositories/notebook-repo.ts
 * @description 笔记本数据访问层（Repository）
 *
 * 封装所有笔记本相关的数据库 CRUD 操作。
 * 使用 better-sqlite3 的同步 API，所有操作都是原子性的。
 *
 * @author zJotter zBustle
 * @created 2026-02-09
 */

import { getDatabase } from '../connection'
import { v4 as uuidv4 } from 'uuid'

/** 笔记本数据结构 */
export interface Notebook {
  /** UUID 唯一标识 */
  id: string
  /** 笔记本标题 */
  title: string
  /** 父笔记本 ID，顶层笔记本为 null */
  parent_id: string | null
  /** 排序权重，数值越小越靠前 */
  sort_order: number
  /** 创建时间（ISO 8601 格式） */
  created_at: string
  /** 最后更新时间（ISO 8601 格式） */
  updated_at: string
}

/**
 * 获取所有笔记本列表
 * 按排序权重和标题排序
 *
 * @returns 所有笔记本的数组
 */
export function getAllNotebooks(): Notebook[] {
  const db = getDatabase()
  return db.prepare(
    'SELECT * FROM notebooks ORDER BY sort_order ASC, title ASC'
  ).all() as Notebook[]
}

/**
 * 根据 ID 获取单个笔记本
 *
 * @param id - 笔记本 UUID
 * @returns 笔记本对象，不存在则返回 undefined
 */
export function getNotebookById(id: string): Notebook | undefined {
  const db = getDatabase()
  return db.prepare('SELECT * FROM notebooks WHERE id = ?')
    .get(id) as Notebook | undefined
}

/**
 * 创建新笔记本
 *
 * @param title - 笔记本标题
 * @param parentId - 父笔记本 ID（可选，默认为顶层）
 * @returns 新创建的笔记本对象
 */
export function createNotebook(title: string, parentId?: string): Notebook {
  const db = getDatabase()
  const id = uuidv4()

  db.prepare(`
    INSERT INTO notebooks (id, title, parent_id, sort_order)
    VALUES (?, ?, ?, ?)
  `).run(id, title, parentId || null, 0)

  return getNotebookById(id)!
}

/**
 * 更新笔记本标题
 *
 * @param id - 笔记本 UUID
 * @param title - 新标题
 * @returns 更新后的笔记本对象
 */
export function updateNotebook(id: string, title: string): Notebook | undefined {
  const db = getDatabase()
  db.prepare(`
    UPDATE notebooks SET title = ?, updated_at = datetime('now')
    WHERE id = ?
  `).run(title, id)

  return getNotebookById(id)
}

/**
 * 删除笔记本及其下所有笔记
 * 由于设置了 ON DELETE CASCADE，删除笔记本时会自动删除其下的笔记
 *
 * @param id - 笔记本 UUID
 * @returns 是否删除成功
 */
export function deleteNotebook(id: string): boolean {
  const db = getDatabase()
  const result = db.prepare('DELETE FROM notebooks WHERE id = ?').run(id)
  return result.changes > 0
}
