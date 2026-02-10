/**
 * @file src/main/database/connection.ts
 * @description SQLite 数据库连接管理（单例模式）
 *
 * 使用 better-sqlite3 创建和管理 SQLite 数据库连接。
 * 数据库文件存储在用户数据目录下（Electron 的 userData 路径），
 * 确保应用数据在不同平台上的持久化存储。
 *
 * 单例模式确保整个应用生命周期中只有一个数据库连接实例，
 * 避免多连接导致的锁冲突问题。
 *
 * @author zJotter zBustle
 * @created 2026-02-09
 */

import Database from 'better-sqlite3'
import { app } from 'electron'
import { join } from 'path'
import { existsSync, mkdirSync } from 'fs'

/** 数据库单例实例 */
let db: Database.Database | null = null

/**
 * 获取数据库文件的存储路径
 * - macOS: ~/Library/Application Support/zjotter/zjotter.db
 * - Windows: %APPDATA%/zjotter/zjotter.db
 * - Linux: ~/.config/zjotter/zjotter.db
 *
 * @returns 数据库文件的完整路径
 */
function getDatabasePath(): string {
  const userDataPath = app.getPath('userData')

  /* 确保用户数据目录存在 */
  if (!existsSync(userDataPath)) {
    mkdirSync(userDataPath, { recursive: true })
  }

  return join(userDataPath, 'zjotter.db')
}

/**
 * 初始化数据库连接
 * - 创建 SQLite 数据库文件（如果不存在）
 * - 启用 WAL 模式提升并发读写性能
 * - 启用外键约束确保数据完整性
 */
export function initDatabase(): void {
  if (db) return /* 已初始化，跳过 */

  const dbPath = getDatabasePath()
  console.log(`[zJotter] 数据库路径: ${dbPath}`)

  /* 创建数据库连接 */
  db = new Database(dbPath)

  /**
   * 启用 WAL (Write-Ahead Logging) 模式
   * WAL 模式允许读写并发，显著提升多线程场景下的性能
   * 这是 SQLite 推荐的生产环境模式
   */
  db.pragma('journal_mode = WAL')

  /**
   * 启用外键约束
   * SQLite 默认不启用外键约束，需要手动开启
   * 确保笔记和笔记本之间的引用完整性
   */
  db.pragma('foreign_keys = ON')

  console.log('[zJotter] 数据库初始化完成')
}

/**
 * 获取数据库连接实例
 * 必须在 initDatabase() 调用之后使用
 *
 * @returns SQLite 数据库连接实例
 * @throws 如果数据库未初始化则抛出错误
 */
export function getDatabase(): Database.Database {
  if (!db) {
    throw new Error('[zJotter] 数据库未初始化，请先调用 initDatabase()')
  }
  return db
}

/**
 * 关闭数据库连接
 * 在应用退出时调用，确保数据完整写入磁盘
 */
export function closeDatabase(): void {
  if (db) {
    db.close()
    db = null
    console.log('[zJotter] 数据库连接已关闭')
  }
}
