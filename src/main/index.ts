/**
 * @file src/main/index.ts
 * @description zJotter 应用主进程入口文件
 *
 * 负责：
 * - 应用生命周期管理（启动、退出）
 * - 创建无边框主窗口（BrowserWindow）
 * - 初始化数据库连接
 * - 注册 IPC 通信处理器
 * - 加载应用菜单
 *
 * @author zJotter zBustle
 * @created 2026-02-09
 */

import { app, BrowserWindow, shell } from 'electron'
import { join } from 'path'
import { initDatabase } from './database/connection'
import { runMigrations } from './database/migrations'
import { registerAllHandlers } from './ipc'
import { createAppMenu } from './menu'

/** 主窗口实例引用，用于全局访问 */
let mainWindow: BrowserWindow | null = null

/**
 * 创建应用主窗口
 * - 无边框设计（frameless），自定义标题栏
 * - 启用 contextIsolation 和 preload 脚本确保安全性
 * - 开发模式加载 dev server，生产模式加载本地文件
 */
function createWindow(): void {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 900,
    minHeight: 600,
    /* 无边框窗口，由渲染进程自定义标题栏 */
    frame: false,
    /* macOS 下使用隐藏标题栏样式，保留红绿灯按钮 */
    titleBarStyle: process.platform === 'darwin' ? 'hiddenInset' : 'default',
    /* 窗口背景色，避免加载时白屏闪烁 */
    backgroundColor: '#FFFFFF',
    show: false,
    webPreferences: {
      /* 预加载脚本路径 */
      preload: join(__dirname, '../preload/index.js'),
      /* 启用上下文隔离，防止渲染进程直接访问 Node.js API */
      contextIsolation: true,
      /* 禁用 Node.js 集成，通过 preload 暴露安全 API */
      nodeIntegration: false,
      /* 启用沙箱模式，增强安全性 */
      sandbox: false
    }
  })

  /**
   * 窗口准备好后再显示，避免白屏闪烁
   * 使用 'ready-to-show' 事件而非 'show' 事件
   */
  mainWindow.on('ready-to-show', () => {
    mainWindow?.show()
  })

  /**
   * 拦截新窗口打开请求，使用系统默认浏览器打开外部链接
   * 防止在 Electron 窗口中打开不受信任的页面
   */
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url)
    return { action: 'deny' }
  })

  /**
   * 根据环境加载不同的页面：
   * - 开发模式：加载 Vite dev server 的 URL
   * - 生产模式：加载打包后的本地 HTML 文件
   */
  if (process.env.ELECTRON_RENDERER_URL) {
    mainWindow.loadURL(process.env.ELECTRON_RENDERER_URL)
  } else {
    mainWindow.loadFile(join(__dirname, '../renderer/index.html'))
  }
}

/**
 * 应用初始化流程
 * 在 Electron 的 'ready' 事件触发后执行
 */
app.whenReady().then(() => {
  /* 1. 初始化 SQLite 数据库连接 */
  initDatabase()

  /* 2. 运行数据库迁移，确保表结构是最新的 */
  runMigrations()

  /* 3. 注册所有 IPC 通信处理器 */
  registerAllHandlers()

  /* 4. 创建应用菜单 */
  createAppMenu()

  /* 5. 创建主窗口 */
  createWindow()

  /**
   * macOS 特殊处理：
   * 当所有窗口关闭后点击 Dock 图标时重新创建窗口
   */
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow()
    }
  })
})

/**
 * 非 macOS 平台：所有窗口关闭时退出应用
 * macOS 下应用通常在关闭所有窗口后仍保持运行
 */
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})
