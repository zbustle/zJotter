/**
 * @file src/renderer/hooks/useAutoSave.ts
 * @description 自动保存 Hook
 *
 * 封装防抖自动保存逻辑，用于编辑器和标题输入。
 * 当内容变化时自动触发保存，减少数据库写入频率。
 *
 * @author zJotter zBustle
 * @created 2026-02-09
 */

import { useState, useEffect, useRef, useCallback } from 'react'

interface UseAutoSaveOptions {
  /** 初始值 */
  initialValue: string
  /** 防抖延迟（毫秒） */
  delay: number
  /** 保存回调 */
  onSave: (value: string) => void
  /** 依赖的 ID（当 ID 变化时重置值） */
  resetKey?: string
}

/**
 * 自动保存 Hook
 *
 * @returns [当前值, 设置值的函数]
 */
export function useAutoSave({
  initialValue,
  delay,
  onSave,
  resetKey
}: UseAutoSaveOptions): [string, (value: string) => void] {
  const [value, setValue] = useState(initialValue)
  const timerRef = useRef<ReturnType<typeof setTimeout>>()
  const onSaveRef = useRef(onSave)
  onSaveRef.current = onSave

  /* 当 resetKey 变化时，同步初始值 */
  useEffect(() => {
    setValue(initialValue)
  }, [resetKey])

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  const handleChange = useCallback(
    (newValue: string) => {
      setValue(newValue)
      if (timerRef.current) clearTimeout(timerRef.current)
      timerRef.current = setTimeout(() => {
        onSaveRef.current(newValue)
      }, delay)
    },
    [delay]
  )

  return [value, handleChange]
}
