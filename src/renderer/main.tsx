/**
 * @file src/renderer/main.tsx
 * @description React 应用入口文件
 *
 * 渲染进程的启动点，负责：
 * - 挂载 React 根组件到 DOM
 * - 导入全局样式（Tailwind CSS）
 *
 * @author zJotter zBustle
 * @created 2026-02-09
 */

import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './assets/styles/index.css'

/**
 * 使用 React 18 的 createRoot API 挂载应用
 * 启用并发模式（Concurrent Mode）
 */
const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
)

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
