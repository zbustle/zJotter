/**
 * @file src/main/menu.ts
 * @description 应用菜单配置
 *
 * 创建 zJotter 的原生应用菜单，包含：
 * - 文件菜单（新建、导入导出、偏好设置）
 * - 编辑菜单（撤销重做、剪切复制、格式化命令）
 * - 视图菜单（缩放、侧边栏、标签面板）
 * - 帮助菜单（GitHub 仓库、关于）
 *
 * @author zJotter zBustle
 * @created 2026-02-09
 */

import { Menu, BrowserWindow, shell } from 'electron'

/** 向当前聚焦窗口发送 IPC 消息 */
function sendToRenderer(channel: string): void {
  const win = BrowserWindow.getFocusedWindow()
  win?.webContents.send(channel)
}

/**
 * 创建并设置应用菜单
 * 根据平台（macOS/Windows/Linux）生成不同的菜单结构
 */
export function createAppMenu(): void {
  const isMac = process.platform === 'darwin'

  const template: Electron.MenuItemConstructorOptions[] = [
    /* macOS 应用菜单（以应用名称命名） */
    ...(isMac
      ? [{
          label: 'zJotter',
          submenu: [
            { role: 'about' as const, label: '关于 zJotter' },
            { type: 'separator' as const },
            {
              label: '偏好设置...',
              accelerator: 'Cmd+,' as const,
              click: () => sendToRenderer('menu:open-preferences')
            },
            { type: 'separator' as const },
            { role: 'services' as const },
            { type: 'separator' as const },
            { role: 'hide' as const },
            { role: 'hideOthers' as const },
            { role: 'unhide' as const },
            { type: 'separator' as const },
            { role: 'quit' as const, label: '退出 zJotter' }
          ]
        }]
      : []),

    /* 文件菜单 */
    {
      label: '文件',
      submenu: [
        {
          label: '新建笔记',
          accelerator: 'CmdOrCtrl+N',
          click: () => sendToRenderer('menu:new-note')
        },
        {
          label: '新建笔记本',
          accelerator: 'CmdOrCtrl+Shift+N',
          click: () => sendToRenderer('menu:new-notebook')
        },
        { type: 'separator' },
        {
          label: '导入 Markdown...',
          accelerator: 'CmdOrCtrl+Shift+I',
          click: () => sendToRenderer('menu:import')
        },
        {
          label: '导出当前笔记...',
          accelerator: 'CmdOrCtrl+Shift+E',
          click: () => sendToRenderer('menu:export')
        },
        { type: 'separator' },
        ...(!isMac
          ? [{
              label: '偏好设置...',
              accelerator: 'Ctrl+,' as const,
              click: () => sendToRenderer('menu:open-preferences')
            },
            { type: 'separator' as const }]
          : []),
        isMac
          ? { role: 'close' as const, label: '关闭窗口' }
          : { role: 'quit' as const, label: '退出' }
      ]
    },

    /* 编辑菜单 */
    {
      label: '编辑',
      submenu: [
        { role: 'undo', label: '撤销' },
        { role: 'redo', label: '重做' },
        { type: 'separator' },
        { role: 'cut', label: '剪切' },
        { role: 'copy', label: '复制' },
        { role: 'paste', label: '粘贴' },
        { role: 'selectAll', label: '全选' },
        { type: 'separator' },
        {
          label: '加粗',
          accelerator: 'CmdOrCtrl+B',
          click: () => sendToRenderer('menu:format-bold')
        },
        {
          label: '斜体',
          accelerator: 'CmdOrCtrl+I',
          click: () => sendToRenderer('menu:format-italic')
        },
        {
          label: '删除线',
          accelerator: 'CmdOrCtrl+Shift+X',
          click: () => sendToRenderer('menu:format-strikethrough')
        },
        {
          label: '行内代码',
          accelerator: 'CmdOrCtrl+E',
          click: () => sendToRenderer('menu:format-code')
        },
        {
          label: '高亮',
          click: () => sendToRenderer('menu:format-highlight')
        },
        {
          label: '插入链接',
          accelerator: 'CmdOrCtrl+K',
          click: () => sendToRenderer('menu:format-link')
        }
      ]
    },

    /* 视图菜单 */
    {
      label: '视图',
      submenu: [
        { role: 'reload', label: '重新加载' },
        { role: 'forceReload', label: '强制重新加载' },
        { role: 'toggleDevTools', label: '开发者工具' },
        { type: 'separator' },
        { role: 'resetZoom', label: '重置缩放' },
        { role: 'zoomIn', label: '放大' },
        { role: 'zoomOut', label: '缩小' },
        { type: 'separator' },
        {
          label: '切换侧边栏',
          accelerator: 'CmdOrCtrl+\\',
          click: () => sendToRenderer('menu:toggle-sidebar')
        },
        {
          label: '切换标签面板',
          click: () => sendToRenderer('menu:toggle-tags')
        },
        { type: 'separator' },
        { role: 'togglefullscreen', label: '全屏' }
      ]
    },

    /* 帮助菜单 */
    {
      label: '帮助',
      submenu: [
        {
          label: 'GitHub 仓库',
          click: () => {
            shell.openExternal('https://github.com/zbustle/zJotter')
          }
        },
        { type: 'separator' },
        ...(!isMac
          ? [{ role: 'about' as const, label: '关于 zJotter' }]
          : [])
      ]
    }
  ]

  /* 构建菜单并应用到应用程序 */
  const menu = Menu.buildFromTemplate(template)
  Menu.setApplicationMenu(menu)
}
