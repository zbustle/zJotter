# zJotter Markdown 开发记录

> 本文件记录 zJotter 项目每个开发阶段的详细进展。

---

## Step 1: 项目初始化
- **开始时间**: 2026-02-09
- **目标**: 搭建项目脚手架，创建目录结构，配置构建工具链
- **涉及文件**: package.json, electron.vite.config.ts, tsconfig.*.json, electron-builder.yml, tailwind.config.js
- **完成内容**:
  - [x] 创建项目目录结构（src/main, src/preload, src/renderer 及子目录）
  - [x] 创建 DEVLOG.md 开发记录文件
  - [x] 初始化 package.json 并安装所有依赖（730 packages）
  - [x] 配置 electron-vite 构建工具（main/preload/renderer 三目标）
  - [x] 配置 TypeScript（tsconfig.json + tsconfig.node.json + tsconfig.web.json）
  - [x] 配置 electron-builder 打包工具（mac/win/linux）
  - [x] 配置 Tailwind CSS 样式框架 + PostCSS
  - [x] 创建 .gitignore
- **遇到的问题**: better-sqlite3 需要为 Electron 重新编译原生模块
- **解决方案**: electron-builder install-app-deps 在 postinstall 中自动处理
- **下一步**: Step 2 主进程基础

---

## Step 2: 主进程基础
- **开始时间**: 2026-02-09
- **目标**: 创建 Electron 主进程入口、应用菜单、数据库连接和迁移系统
- **涉及文件**: src/main/index.ts, src/main/menu.ts, src/main/database/connection.ts, src/main/database/migrations.ts, resources/migrations/001_initial_schema.sql
- **完成内容**:
  - [x] 应用入口和无边框窗口创建（macOS hiddenInset 标题栏）
  - [x] 应用菜单（文件/编辑/视图，支持 macOS 和 Windows）
  - [x] SQLite 数据库连接单例（WAL 模式 + 外键约束）
  - [x] 数据库迁移系统（自动检测并执行新迁移）
  - [x] 初始数据库 Schema（notebooks, notes, settings 三表 + 索引 + 默认笔记本）
- **遇到的问题**: 无
- **下一步**: Step 3 数据访问层

---

## Step 3: 数据访问层
- **开始时间**: 2026-02-09
- **目标**: 创建 Repository 层封装数据库 CRUD 操作
- **涉及文件**: src/main/database/repositories/note-repo.ts, notebook-repo.ts, settings-repo.ts
- **完成内容**:
  - [x] 笔记本 Repository（CRUD + 禁止删除默认笔记本）
  - [x] 笔记 Repository（CRUD + 搜索 + 回收站 + 置顶排序）
  - [x] 设置 Repository（键值对读写 + UPSERT）
- **遇到的问题**: 无
- **下一步**: Step 4 IPC 层

---

## Step 4: IPC 层
- **开始时间**: 2026-02-09
- **目标**: 创建 IPC 处理器和 preload 安全 API
- **涉及文件**: src/main/ipc/*.ts, src/preload/index.ts
- **完成内容**:
  - [x] 笔记 IPC 处理器（7 个通道）
  - [x] 笔记本 IPC 处理器（5 个通道）
  - [x] 设置 IPC 处理器（3 个通道）
  - [x] Preload 脚本（contextBridge 暴露类型安全 API）
  - [x] IPC 处理器注册中心
- **遇到的问题**: 无
- **下一步**: Step 5 渲染进程 + 主题系统

---

## Step 5: 渲染进程基础 + 主题系统
- **开始时间**: 2026-02-09
- **目标**: 创建 React 入口、类型定义、6 个内置主题
- **涉及文件**: src/renderer/index.html, main.tsx, App.tsx, types/index.ts, assets/styles/themes/*.ts
- **完成内容**:
  - [x] HTML 入口和 React 挂载点
  - [x] React 入口文件（StrictMode）
  - [x] App 根组件（主题初始化 + 布局渲染）
  - [x] 共享类型定义（Note, Notebook, Theme, window.api 声明）
  - [x] 全局 CSS（Tailwind + 自定义滚动条 + 标题栏拖拽 + 编辑器样式）
  - [x] 6 个内置主题文件（zJotter Light/Dark, Material Ocean/Palenight/Darker/Lighter）
  - [x] 主题管理器（CSS 变量注入 + 自定义强调色支持）
- **遇到的问题**: 无
- **下一步**: Step 6 状态管理

---

## Step 6: 状态管理
- **开始时间**: 2026-02-09
- **目标**: 创建 Zustand 状态管理 stores
- **涉及文件**: src/renderer/stores/*.ts
- **完成内容**:
  - [x] 笔记本 Store（加载/选中/创建/更新/删除）
  - [x] 笔记 Store（加载/选中/创建/更新/删除/搜索 + 自动保存状态）
  - [x] 设置 Store（主题/强调色 + 持久化到数据库）
  - [x] UI Store（侧边栏/搜索/对话框状态）
- **遇到的问题**: 无
- **下一步**: Step 7 UI 组件

---

## Step 7: UI 组件
- **开始时间**: 2026-02-09
- **目标**: 创建所有 UI 组件
- **涉及文件**: src/renderer/components/**/*.tsx
- **完成内容**:
  - [x] AppLayout（三栏布局 + 自定义标题栏 + 空状态引导）
  - [x] Sidebar（笔记本侧边栏 + 新建按钮）
  - [x] NoteList（笔记卡片列表 + 搜索 + 新建 + 时间格式化）
  - [x] StatusBar（字数/行数/保存状态/主题名称）
  - [x] NotebookTree（笔记本树形列表 + 选中高亮 + 右键删除）
  - [x] NotebookDialog（新建笔记本模态对话框）
  - [x] NoteHeader（笔记标题编辑 + 防抖自动保存）
  - [x] MilkdownEditor（MVP textarea 编辑器 + 防抖自动保存）
- **遇到的问题**: Milkdown WYSIWYG 集成需要较多配置，MVP 阶段先用 textarea
- **解决方案**: 使用 textarea 作为基础编辑器，后续迭代替换为 Milkdown
- **下一步**: 构建验证

---

## 构建验证
- **时间**: 2026-02-09
- **结果**: 构建成功
  - main: 10.43 kB (11 modules)
  - preload: 2.27 kB (1 module)
  - renderer: 241.00 kB + 15.75 kB CSS (52 modules)

---

## Step 8: 功能增强迭代
- **开始时间**: 2026-02-09
- **目标**: 完善 MVP 功能，补充缺失特性
- **完成内容**:

### 8.1 自定义 Hooks
- [x] `useDebounce` - 通用防抖 Hook
- [x] `useAutoSave` - 自动保存 Hook（封装防抖 + 值同步）
- **涉及文件**: src/renderer/hooks/useDebounce.ts, useAutoSave.ts, index.ts

### 8.2 标签系统
- [x] 数据库迁移 002：tags 表 + note_tags 关联表 + 索引
- [x] 标签 Repository（CRUD + 笔记关联管理）
- [x] 标签 IPC 处理器（6 个通道）
- [x] 标签 Zustand Store
- [x] TagPanel 组件（标签显示/添加/移除/创建）
- **涉及文件**: resources/migrations/002_tags_system.sql, src/main/database/repositories/tag-repo.ts, src/main/ipc/tag-handlers.ts, src/renderer/stores/tag-store.ts, src/renderer/components/editor/TagPanel.tsx

### 8.3 Milkdown 编辑器集成
- [x] 替换 textarea 为完整的 Milkdown WYSIWYG 编辑器
- [x] 支持 CommonMark + GFM 语法
- [x] 集成 history（撤销/重做）、clipboard（剪贴板）、listener（内容监听）插件
- [x] 完善编辑器 CSS 样式（标题、代码块、引用、表格、列表、链接等）
- **涉及文件**: src/renderer/components/editor/MilkdownEditor.tsx, src/renderer/assets/styles/index.css

### 8.4 笔记本管理增强
- [x] 右键菜单支持重命名和删除
- [x] 重命名笔记本对话框
- **涉及文件**: src/renderer/components/sidebar/NotebookTree.tsx, src/renderer/components/sidebar/RenameNotebookDialog.tsx

### 8.5 笔记管理增强
- [x] 笔记右键菜单（置顶/移动/导出/删除）
- [x] 笔记置顶/取消置顶
- [x] 笔记移动到其他笔记本（MoveNoteDialog）
- [x] 笔记列表显示置顶图标
- [x] 搜索清空时自动恢复笔记列表
- **涉及文件**: src/renderer/components/layout/NoteList.tsx, src/renderer/components/shared/MoveNoteDialog.tsx, src/main/database/repositories/note-repo.ts

### 8.6 回收站系统
- [x] 回收站笔记查询 API
- [x] 笔记恢复 API
- [x] 侧边栏视图切换（笔记本/回收站）
- [x] TrashView 组件（恢复/永久删除）
- **涉及文件**: src/renderer/components/layout/TrashView.tsx, src/renderer/components/layout/Sidebar.tsx

### 8.7 导入/导出功能
- [x] 导出笔记为 .md 文件（系统保存对话框）
- [x] 批量导入 .md 文件（自动提取标题）
- [x] 应用菜单添加导入/导出入口
- [x] 笔记列表添加导入按钮
- **涉及文件**: src/main/ipc/export-handlers.ts, src/main/menu.ts, src/renderer/components/layout/NoteList.tsx

### 8.8 快捷键系统
- [x] Cmd/Ctrl+N: 新建笔记
- [x] Cmd/Ctrl+Shift+N: 新建笔记本
- [x] Cmd/Ctrl+B: 切换侧边栏
- [x] Cmd/Ctrl+I: 导入 Markdown（菜单）
- [x] Cmd/Ctrl+E: 导出当前笔记（菜单）
- **涉及文件**: src/renderer/components/layout/AppLayout.tsx, src/main/menu.ts

### 8.9 UI Store 增强
- [x] 侧边栏视图模式（notebooks/trash/tags）
- [x] 右键菜单状态管理
- [x] 移动笔记对话框状态
- [x] 重命名笔记本对话框状态
- **涉及文件**: src/renderer/stores/ui-store.ts

### 8.10 API 层扩展
- [x] Preload 新增 12 个 API 方法（总计 27 个）
- [x] 类型定义新增 Tag 类型和所有新 API 声明
- **涉及文件**: src/preload/index.ts, src/renderer/types/index.ts
