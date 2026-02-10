/**
 * @file src/main/database/repositories/tag-repo.ts
 * @description 标签数据访问层（Repository）
 *
 * 封装所有标签相关的数据库 CRUD 操作，包括：
 * - 标签的创建、查询、删除
 * - 笔记与标签的关联管理
 *
 * @author zJotter zBustle
 * @created 2026-02-09
 */

import { getDatabase } from '../connection'
import { v4 as uuidv4 } from 'uuid'

/** 标签数据结构 */
export interface Tag {
  id: string
  name: string
  color: string
  created_at: string
}

/**
 * 获取所有标签
 */
export function getAllTags(): Tag[] {
  const db = getDatabase()
  return db.prepare(
    'SELECT * FROM tags ORDER BY name ASC'
  ).all() as Tag[]
}

/**
 * 创建新标签
 */
export function createTag(name: string, color: string = '#6366F1'): Tag {
  const db = getDatabase()
  const id = uuidv4()
  db.prepare('INSERT INTO tags (id, name, color) VALUES (?, ?, ?)')
    .run(id, name, color)
  return db.prepare('SELECT * FROM tags WHERE id = ?').get(id) as Tag
}

/**
 * 删除标签
 */
export function deleteTag(id: string): boolean {
  const db = getDatabase()
  const result = db.prepare('DELETE FROM tags WHERE id = ?').run(id)
  return result.changes > 0
}

/**
 * 获取笔记的所有标签
 */
export function getTagsByNote(noteId: string): Tag[] {
  const db = getDatabase()
  return db.prepare(`
    SELECT t.* FROM tags t
    INNER JOIN note_tags nt ON t.id = nt.tag_id
    WHERE nt.note_id = ?
    ORDER BY t.name ASC
  `).all(noteId) as Tag[]
}

/**
 * 给笔记添加标签
 */
export function addTagToNote(noteId: string, tagId: string): void {
  const db = getDatabase()
  db.prepare(
    'INSERT OR IGNORE INTO note_tags (note_id, tag_id) VALUES (?, ?)'
  ).run(noteId, tagId)
}

/**
 * 从笔记移除标签
 */
export function removeTagFromNote(noteId: string, tagId: string): void {
  const db = getDatabase()
  db.prepare(
    'DELETE FROM note_tags WHERE note_id = ? AND tag_id = ?'
  ).run(noteId, tagId)
}
