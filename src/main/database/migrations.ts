/**
 * @file src/main/database/migrations.ts
 * @description 数据库迁移系统
 *
 * 管理数据库 Schema 的版本控制和自动迁移。
 * 迁移文件存放在 resources/migrations/ 目录下，
 * 按编号顺序执行（001_, 002_, ...）。
 *
 * 迁移记录存储在 _migrations 表中，
 * 已执行的迁移不会重复执行。
 *
 * @author zJotter zBustle
 * @created 2026-02-09
 */

import { getDatabase } from './connection'
import { readFileSync, readdirSync } from 'fs'
import { join } from 'path'

/**
 * 获取迁移文件目录路径
 * 开发模式和生产模式下路径不同：
 * - 开发模式: 项目根目录/resources/migrations/
 * - 生产模式: 应用资源目录/resources/migrations/
 *
 * @returns 迁移文件目录的完整路径
 */
function getMigrationsDir(): string {
  /**
   * __dirname 在打包后指向 out/main/，
   * 需要回退到项目根目录找到 resources 文件夹
   */
  return join(__dirname, '../../resources/migrations')
}

/**
 * 运行所有待执行的数据库迁移
 *
 * 执行流程：
 * 1. 创建 _migrations 跟踪表（如果不存在）
 * 2. 读取 migrations 目录下所有 .sql 文件
 * 3. 按文件名排序，跳过已执行的迁移
 * 4. 在事务中执行每个新迁移并记录
 */
export function runMigrations(): void {
  const db = getDatabase()

  /* 创建迁移跟踪表，记录已执行的迁移文件名和执行时间 */
  db.exec(`
    CREATE TABLE IF NOT EXISTS _migrations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE,
      executed_at TEXT NOT NULL DEFAULT (datetime('now'))
    )
  `)

  /* 获取已执行的迁移列表 */
  const executed = db.prepare('SELECT name FROM _migrations')
    .all() as { name: string }[]
  const executedSet = new Set(executed.map(m => m.name))

  /* 读取迁移目录下的所有 .sql 文件 */
  const migrationsDir = getMigrationsDir()
  let files: string[]
  try {
    files = readdirSync(migrationsDir)
      .filter(f => f.endsWith('.sql'))
      .sort() /* 按文件名排序，确保按编号顺序执行 */
  } catch {
    console.warn('[zJotter] 迁移目录不存在，跳过迁移')
    return
  }

  /* 逐个执行未运行的迁移 */
  for (const file of files) {
    if (executedSet.has(file)) continue /* 跳过已执行的迁移 */

    console.log(`[zJotter] 执行迁移: ${file}`)
    const sql = readFileSync(join(migrationsDir, file), 'utf-8')

    /**
     * 在事务中执行迁移 SQL 和记录操作
     * 如果迁移失败，事务会自动回滚，不会留下半完成的状态
     */
    const migrate = db.transaction(() => {
      db.exec(sql)
      db.prepare('INSERT INTO _migrations (name) VALUES (?)')
        .run(file)
    })

    migrate()
    console.log(`[zJotter] 迁移完成: ${file}`)
  }
}
