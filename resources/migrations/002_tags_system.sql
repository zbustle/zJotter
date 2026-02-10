-- =============================================================
-- zJotter Markdown 标签系统 & 笔记增强
-- 版本: 002
-- 日期: 2026-02-09
-- 描述: 添加标签表和笔记-标签关联表
-- =============================================================

-- -------------------------------------------------------------
-- 标签表 (tags)
-- 用于给笔记分类和标记
-- -------------------------------------------------------------
CREATE TABLE IF NOT EXISTS tags (
  id          TEXT PRIMARY KEY,          -- UUID 主键
  name        TEXT NOT NULL UNIQUE,      -- 标签名称（唯一）
  color       TEXT DEFAULT '#6366F1',    -- 标签颜色（十六进制）
  created_at  TEXT NOT NULL DEFAULT (datetime('now'))
);

-- -------------------------------------------------------------
-- 笔记-标签关联表 (note_tags)
-- 多对多关系：一个笔记可以有多个标签，一个标签可以关联多个笔记
-- -------------------------------------------------------------
CREATE TABLE IF NOT EXISTS note_tags (
  note_id     TEXT NOT NULL REFERENCES notes(id) ON DELETE CASCADE,
  tag_id      TEXT NOT NULL REFERENCES tags(id) ON DELETE CASCADE,
  PRIMARY KEY (note_id, tag_id)
);

-- 索引：按笔记查询标签
CREATE INDEX IF NOT EXISTS idx_note_tags_note ON note_tags(note_id);

-- 索引：按标签查询笔记
CREATE INDEX IF NOT EXISTS idx_note_tags_tag ON note_tags(tag_id);
