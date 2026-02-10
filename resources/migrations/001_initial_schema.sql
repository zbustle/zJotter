-- =============================================================
-- zJotter Markdown 初始数据库 Schema
-- 版本: 001
-- 日期: 2026-02-09
-- 描述: 创建笔记本、笔记、设置三张核心表及相关索引
-- =============================================================

-- -------------------------------------------------------------
-- 笔记本表 (notebooks)
-- 支持嵌套结构（通过 parent_id 自引用实现树形层级）
-- -------------------------------------------------------------
CREATE TABLE IF NOT EXISTS notebooks (
  id          TEXT PRIMARY KEY,          -- UUID 主键
  title       TEXT NOT NULL,             -- 笔记本标题
  parent_id   TEXT REFERENCES notebooks(id) ON DELETE SET NULL,  -- 父笔记本 ID（顶层为 NULL）
  sort_order  INTEGER DEFAULT 0,         -- 排序权重（数值越小越靠前）
  created_at  TEXT NOT NULL DEFAULT (datetime('now')),  -- 创建时间
  updated_at  TEXT NOT NULL DEFAULT (datetime('now'))   -- 最后更新时间
);

-- -------------------------------------------------------------
-- 笔记表 (notes)
-- 每条笔记必须属于一个笔记本
-- body 字段存储 Markdown 原始文本
-- -------------------------------------------------------------
CREATE TABLE IF NOT EXISTS notes (
  id          TEXT PRIMARY KEY,          -- UUID 主键
  title       TEXT NOT NULL DEFAULT '',  -- 笔记标题
  body        TEXT NOT NULL DEFAULT '',  -- Markdown 正文内容
  notebook_id TEXT NOT NULL REFERENCES notebooks(id) ON DELETE CASCADE,  -- 所属笔记本
  is_pinned   INTEGER DEFAULT 0,         -- 是否置顶（0=否, 1=是）
  is_trashed  INTEGER DEFAULT 0,         -- 是否在回收站（0=否, 1=是）
  sort_order  INTEGER DEFAULT 0,         -- 排序权重
  created_at  TEXT NOT NULL DEFAULT (datetime('now')),  -- 创建时间
  updated_at  TEXT NOT NULL DEFAULT (datetime('now'))   -- 最后更新时间
);

-- -------------------------------------------------------------
-- 设置表 (settings)
-- 键值对存储，用于保存用户偏好设置
-- 如：主题选择、强调色、字体大小等
-- -------------------------------------------------------------
CREATE TABLE IF NOT EXISTS settings (
  key   TEXT PRIMARY KEY,   -- 设置项名称
  value TEXT NOT NULL        -- 设置项值（JSON 字符串或纯文本）
);

-- -------------------------------------------------------------
-- 索引定义
-- 为常用查询场景创建索引，提升查询性能
-- -------------------------------------------------------------

-- 按笔记本查询笔记（最常用的查询场景）
CREATE INDEX IF NOT EXISTS idx_notes_notebook ON notes(notebook_id);

-- 按更新时间倒序排列笔记（笔记列表默认排序）
CREATE INDEX IF NOT EXISTS idx_notes_updated ON notes(updated_at DESC);

-- 按父笔记本查询子笔记本（树形结构展开）
CREATE INDEX IF NOT EXISTS idx_notebooks_parent ON notebooks(parent_id);

-- 按回收站状态过滤笔记
CREATE INDEX IF NOT EXISTS idx_notes_trashed ON notes(is_trashed);
