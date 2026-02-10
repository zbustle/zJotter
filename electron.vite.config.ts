/**
 * @file electron.vite.config.ts
 * @description electron-vite 构建配置文件
 *
 * 该文件配置了 Electron 应用的三个构建目标：
 * - main: Electron 主进程（Node.js 环境）
 * - preload: 预加载脚本（Node.js + 浏览器桥接）
 * - renderer: 渲染进程（浏览器环境，React 应用）
 *
 * @author zJotter Team
 * @created 2026-02-09
 */

import { resolve } from 'path'
import { defineConfig, externalizeDepsPlugin } from 'electron-vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  /**
   * 主进程构建配置
   * - 使用 externalizeDepsPlugin 将 node_modules 中的依赖外部化，
   *   避免将 better-sqlite3 等原生模块打包进 bundle
   */
  main: {
    plugins: [externalizeDepsPlugin()],
    build: {
      outDir: 'out/main',
      rollupOptions: {
        input: {
          index: resolve(__dirname, 'src/main/index.ts')
        }
      }
    }
  },

  /**
   * 预加载脚本构建配置
   * - 同样外部化依赖，因为 preload 运行在 Node.js 环境中
   */
  preload: {
    plugins: [externalizeDepsPlugin()],
    build: {
      outDir: 'out/preload',
      rollupOptions: {
        input: {
          index: resolve(__dirname, 'src/preload/index.ts')
        }
      }
    }
  },

  /**
   * 渲染进程构建配置
   * - 使用 React 插件支持 JSX/TSX
   * - 配置 Tailwind CSS 的 PostCSS 处理
   * - 入口为 src/renderer/index.html
   */
  renderer: {
    plugins: [react()],
    root: resolve(__dirname, 'src/renderer'),
    build: {
      outDir: resolve(__dirname, 'out/renderer'),
      rollupOptions: {
        input: {
          index: resolve(__dirname, 'src/renderer/index.html')
        }
      }
    },
    resolve: {
      alias: {
        '@': resolve(__dirname, 'src/renderer')
      }
    }
  }
})
