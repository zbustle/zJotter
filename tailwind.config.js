/**
 * @file tailwind.config.js
 * @description Tailwind CSS 配置文件
 *
 * 配置 Tailwind CSS 的扫描路径和自定义主题扩展。
 * 主题颜色通过 CSS 变量实现，支持动态主题切换。
 *
 * @author zJotter Team
 * @created 2026-02-09
 */

/** @type {import('tailwindcss').Config} */
module.exports = {
  /* 扫描渲染进程中的所有 TSX/TS/HTML 文件 */
  content: [
    './src/renderer/**/*.{ts,tsx,html}'
  ],

  /* 通过 data-theme 属性控制深色模式 */
  darkMode: ['selector', '[data-theme-type="dark"]'],

  theme: {
    extend: {
      /**
       * 自定义颜色 - 映射到 CSS 变量
       * 这些变量由主题管理器动态设置
       */
      colors: {
        'bg-primary': 'var(--bg-primary)',
        'bg-secondary': 'var(--bg-secondary)',
        'bg-sidebar': 'var(--bg-sidebar)',
        'bg-titlebar': 'var(--bg-titlebar)',
        'bg-hover': 'var(--bg-hover)',
        'bg-selected': 'var(--bg-selected)',
        'text-primary': 'var(--text-primary)',
        'text-secondary': 'var(--text-secondary)',
        'text-muted': 'var(--text-muted)',
        accent: 'var(--accent)',
        'accent-light': 'var(--accent-light)',
        border: 'var(--border)',
      },

      /** 自定义字体 */
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
    },
  },

  plugins: [],
}
