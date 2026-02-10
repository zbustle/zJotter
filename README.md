# zJotter Markdown

现代化跨平台 Markdown 笔记桌面应用，基于 Electron + React + TypeScript 构建。

## 特性

- **所见即所得编辑** - 基于 Milkdown 的 WYSIWYG Markdown 编辑器，支持 CommonMark + GFM
- **笔记本管理** - 树形笔记本结构，支持创建、重命名、删除
- **标签系统** - 给笔记添加彩色标签，灵活分类
- **自动保存** - 防抖自动保存，无需手动操作
- **回收站** - 软删除机制，误删可恢复
- **导入/导出** - 支持 .md 文件的导入和导出
- **6 套主题** - 内置 6 套精心设计的主题，支持自定义强调色
- **快捷键** - 完整的键盘快捷键支持
- **跨平台** - 支持 macOS、Windows、Linux
- **本地存储** - SQLite 数据库，数据完全在本地

## 截图

> 应用截图待添加

## 快速开始

### 环境要求

- Node.js >= 18
- npm >= 9

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run dev
```

### 构建

```bash
# 构建（不打包）
npm run build

# macOS
npm run build:mac

# Windows
npm run build:win

# Linux
npm run build:linux
```

## 快捷键

| 快捷键 | 功能 |
|--------|------|
| `Cmd/Ctrl + N` | 新建笔记 |
| `Cmd/Ctrl + Shift + N` | 新建笔记本 |
| `Cmd/Ctrl + B` | 切换侧边栏 |
| `Cmd/Ctrl + I` | 导入 Markdown 文件 |
| `Cmd/Ctrl + E` | 导出当前笔记 |
| `Cmd/Ctrl + Z` | 撤销 |
| `Cmd/Ctrl + Shift + Z` | 重做 |

## 技术栈

| 类别 | 技术 |
|------|------|
| 桌面框架 | Electron 33 |
| 前端框架 | React 18 |
| 语言 | TypeScript 5.7 |
| 状态管理 | Zustand 5 |
| 编辑器 | Milkdown 7.6 (ProseMirror + remark) |
| 样式 | Tailwind CSS 3.4 |
| 数据库 | SQLite (better-sqlite3) |
| 构建工具 | electron-vite + Vite 5 |
| 打包工具 | electron-builder 25 |

## 项目结构

```
src/
├── main/                    # Electron 主进程
│   ├── index.ts             # 应用入口、窗口管理
│   ├── menu.ts              # 原生应用菜单
│   ├── database/            # 数据库层
│   │   ├── connection.ts    # SQLite 连接（单例、WAL 模式）
│   │   ├── migrations.ts    # 自动迁移系统
│   │   └── repositories/    # 数据访问层（Repository 模式）
│   └── ipc/                 # IPC 通信处理器
├── preload/
│   └── index.ts             # contextBridge 安全 API（27 个方法）
└── renderer/                # React 前端
    ├── components/          # UI 组件
    │   ├── editor/          # 编辑器（Milkdown、标题、标签）
    │   ├── layout/          # 布局（三栏、侧边栏、状态栏）
    │   ├── sidebar/         # 侧边栏（笔记本树、对话框）
    │   └── shared/          # 共享组件（右键菜单、对话框）
    ├── stores/              # Zustand 状态管理（5 个 Store）
    ├── hooks/               # 自定义 Hooks
    ├── types/               # TypeScript 类型定义
    └── assets/styles/       # 全局样式 + 6 套主题
```

## 数据存储

数据库文件位置：
- **macOS**: `~/Library/Application Support/zjotter/zjotter.db`
- **Windows**: `%APPDATA%/zjotter/zjotter.db`
- **Linux**: `~/.config/zjotter/zjotter.db`

## 安全设计

- `contextIsolation: true` - 渲染进程上下文隔离
- `nodeIntegration: false` - 禁用 Node.js 直接访问
- `contextBridge` - 仅暴露必要的安全 API
- 外部链接使用系统浏览器打开

## 许可证

MIT
