# zJotter Markdown - 功能清单

> 版本: 0.2.0 | 更新日期: 2026-02-09

---

## 核心功能

### 笔记管理
| 功能 | 状态 | 说明 |
|------|------|------|
| 创建笔记 | ✅ | 在当前笔记本下创建新笔记 |
| 编辑笔记 | ✅ | Milkdown WYSIWYG 编辑器 |
| 自动保存 | ✅ | 防抖 1000ms，减少数据库写入 |
| 删除笔记 | ✅ | 软删除（移入回收站） |
| 搜索笔记 | ✅ | 按标题模糊搜索 |
| 笔记置顶 | ✅ | 置顶笔记排在列表最前 |
| 笔记移动 | ✅ | 移动笔记到其他笔记本 |
| 笔记摘要 | ✅ | 自动提取前 80 字符作为预览 |
| 相对时间 | ✅ | 刚刚/X分钟前/X小时前/X天前 |

### 笔记本管理
| 功能 | 状态 | 说明 |
|------|------|------|
| 创建笔记本 | ✅ | 模态对话框输入名称 |
| 重命名笔记本 | ✅ | 右键菜单 → 重命名 |
| 删除笔记本 | ✅ | 右键菜单 → 删除（级联删除笔记） |
| 默认笔记本保护 | ✅ | 默认笔记本不可删除 |
| 树形结构 | ✅ | 支持 parent_id 嵌套 |

### Markdown 编辑器
| 功能 | 状态 | 说明 |
|------|------|------|
| WYSIWYG 编辑 | ✅ | 基于 Milkdown (ProseMirror + remark) |
| CommonMark 语法 | ✅ | 标题、粗体、斜体、链接、图片等 |
| GFM 扩展 | ✅ | 表格、任务列表、删除线 |
| 撤销/重做 | ✅ | history 插件 |
| 剪贴板 | ✅ | clipboard 插件 |
| 代码块 | ✅ | 等宽字体 + 背景色 |
| 引用块 | ✅ | 左侧强调色边框 |

### 标签系统
| 功能 | 状态 | 说明 |
|------|------|------|
| 创建标签 | ✅ | 自定义名称和颜色 |
| 删除标签 | ✅ | 级联删除关联 |
| 给笔记添加标签 | ✅ | 标签选择器 |
| 从笔记移除标签 | ✅ | 点击 x 移除 |
| 标签面板 | ✅ | 编辑器标题下方显示 |

### 回收站
| 功能 | 状态 | 说明 |
|------|------|------|
| 查看已删除笔记 | ✅ | 侧边栏切换到回收站视图 |
| 恢复笔记 | ✅ | 从回收站恢复到原笔记本 |
| 永久删除 | ✅ | 确认后从数据库移除 |

### 导入/导出
| 功能 | 状态 | 说明 |
|------|------|------|
| 导出为 .md | ✅ | 系统保存对话框，自动添加标题 |
| 批量导入 .md | ✅ | 支持多选，自动提取标题 |

### 主题系统
| 功能 | 状态 | 说明 |
|------|------|------|
| 6 套内置主题 | ✅ | zJotter Light/Dark, Material Ocean/Palenight/Darker/Lighter |
| CSS 变量动态切换 | ✅ | 无需重新渲染组件 |
| 自定义强调色 | ✅ | 用户可覆盖主题强调色 |
| 主题持久化 | ✅ | 保存到 SQLite |

### 快捷键
| 快捷键 | 功能 |
|--------|------|
| Cmd/Ctrl + N | 新建笔记 |
| Cmd/Ctrl + Shift + N | 新建笔记本 |
| Cmd/Ctrl + B | 切换侧边栏 |
| Cmd/Ctrl + I | 导入 Markdown |
| Cmd/Ctrl + E | 导出当前笔记 |
| Cmd/Ctrl + Z | 撤销 |
| Cmd/Ctrl + Shift + Z | 重做 |

---

## 技术架构

### 前端
- **React 18** + TypeScript 5.7
- **Zustand 5** 状态管理（5 个 Store）
- **Milkdown 7.6** WYSIWYG 编辑器
- **Tailwind CSS 3.4** 样式框架
- **Framer Motion 11** 动画库

### 后端
- **Electron 33** 桌面框架
- **better-sqlite3 11** 数据库
- **SQLite WAL 模式** 高性能读写
- **contextBridge** 安全 API 暴露

### 构建
- **electron-vite 2** 构建工具
- **electron-builder 25** 跨平台打包
- **Vite 5** 模块打包

### 数据库表
| 表名 | 说明 |
|------|------|
| notebooks | 笔记本（支持树形嵌套） |
| notes | 笔记（Markdown 正文 + 元数据） |
| settings | 设置（键值对存储） |
| tags | 标签（名称 + 颜色） |
| note_tags | 笔记-标签关联（多对多） |
| _migrations | 迁移记录 |

---

## 文件结构

```
src/
├── main/                          # Electron 主进程
│   ├── index.ts                   # 应用入口
│   ├── menu.ts                    # 应用菜单
│   ├── database/
│   │   ├── connection.ts          # SQLite 连接
│   │   ├── migrations.ts          # 迁移系统
│   │   └── repositories/
│   │       ├── note-repo.ts       # 笔记 CRUD
│   │       ├── notebook-repo.ts   # 笔记本 CRUD
│   │       ├── settings-repo.ts   # 设置读写
│   │       └── tag-repo.ts        # 标签 CRUD
│   └── ipc/
│       ├── index.ts               # 处理器注册中心
│       ├── note-handlers.ts       # 笔记 IPC (12 通道)
│       ├── notebook-handlers.ts   # 笔记本 IPC (5 通道)
│       ├── settings-handlers.ts   # 设置 IPC (3 通道)
│       ├── tag-handlers.ts        # 标签 IPC (6 通道)
│       └── export-handlers.ts     # 导入导出 IPC (2 通道)
├── preload/
│   └── index.ts                   # 安全 API 桥接 (27 方法)
└── renderer/
    ├── App.tsx                    # 根组件
    ├── main.tsx                   # React 入口
    ├── types/index.ts             # 类型定义
    ├── hooks/
    │   ├── index.ts               # Hooks 导出
    │   ├── useDebounce.ts         # 防抖 Hook
    │   └── useAutoSave.ts         # 自动保存 Hook
    ├── stores/
    │   ├── note-store.ts          # 笔记状态
    │   ├── notebook-store.ts      # 笔记本状态
    │   ├── settings-store.ts      # 设置状态
    │   ├── ui-store.ts            # UI 状态
    │   └── tag-store.ts           # 标签状态
    ├── components/
    │   ├── editor/
    │   │   ├── MilkdownEditor.tsx # Milkdown 编辑器
    │   │   ├── NoteHeader.tsx     # 标题编辑
    │   │   └── TagPanel.tsx       # 标签面板
    │   ├── layout/
    │   │   ├── AppLayout.tsx      # 主布局 + 快捷键
    │   │   ├── NoteList.tsx       # 笔记列表
    │   │   ├── Sidebar.tsx        # 侧边栏
    │   │   ├── StatusBar.tsx      # 状态栏
    │   │   └── TrashView.tsx      # 回收站视图
    │   ├── sidebar/
    │   │   ├── NotebookTree.tsx   # 笔记本树
    │   │   ├── NotebookDialog.tsx # 新建对话框
    │   │   └── RenameNotebookDialog.tsx # 重命名对话框
    │   └── shared/
    │       ├── ContextMenu.tsx    # 右键菜单
    │       └── MoveNoteDialog.tsx # 移动笔记对话框
    └── assets/styles/
        ├── index.css              # 全局样式
        └── themes/                # 6 套主题
```
