/**
 * @file src/main/database/repositories/settings-repo.ts
 * @description 设置数据访问层（Repository）
 *
 * 管理应用设置的读写操作。
 * 设置以键值对形式存储在 SQLite 的 settings 表中。
 * 值统一存储为字符串，复杂数据使用 JSON 序列化。
 *
 * @author zJotter zBustle
 * @created 2026-02-09
 */

import { getDatabase } from '../connection'

/**
 * 获取指定设置项的值
 *
 * @param key - 设置项名称
 * @param defaultValue - 默认值（设置项不存在时返回）
 * @returns 设置项的值，或默认值
 */
export function getSetting(key: string, defaultValue: string = ''): string {
  const db = getDatabase()
  const row = db.prepare('SELECT value FROM settings WHERE key = ?')
    .get(key) as { value: string } | undefined

  return row?.value ?? defaultValue
}

/**
 * 设置/更新指定设置项的值
 * 使用 UPSERT 语法：存在则更新，不存在则插入
 *
 * @param key - 设置项名称
 * @param value - 设置项值
 */
export function setSetting(key: string, value: string): void {
  const db = getDatabase()
  db.prepare(`
    INSERT INTO settings (key, value) VALUES (?, ?)
    ON CONFLICT(key) DO UPDATE SET value = excluded.value
  `).run(key, value)
}

/**
 * 获取所有设置项
 *
 * @returns 所有设置项的键值对对象
 */
export function getAllSettings(): Record<string, string> {
  const db = getDatabase()
  const rows = db.prepare('SELECT key, value FROM settings')
    .all() as { key: string; value: string }[]

  /* 将数组转换为键值对对象，方便前端使用 */
  const settings: Record<string, string> = {}
  for (const row of rows) {
    settings[row.key] = row.value
  }
  return settings
}

/**
 * 删除指定设置项
 *
 * @param key - 设置项名称
 */
export function deleteSetting(key: string): void {
  const db = getDatabase()
  db.prepare('DELETE FROM settings WHERE key = ?').run(key)
}
