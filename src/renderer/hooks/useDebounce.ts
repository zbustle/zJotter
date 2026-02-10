/**
 * @file src/renderer/hooks/useDebounce.ts
 * @description 防抖 Hook
 *
 * 提供通用的防抖功能，用于减少高频操作的执行次数。
 * 典型场景：输入框自动保存、搜索建议等。
 *
 * @author zJotter zBustle
 * @created 2026-02-09
 */

import { useRef, useCallback, useEffect } from 'react'

/**
 * 防抖 Hook
 * 在指定延迟时间内，如果再次调用则重置计时器
 *
 * @param callback - 需要防抖的回调函数
 * @param delay - 延迟时间（毫秒）
 * @returns 防抖后的函数
 */
export function useDebounce<T extends (...args: unknown[]) => void>(
  callback: T,
  delay: number
): (...args: Parameters<T>) => void {
  const timerRef = useRef<ReturnType<typeof setTimeout>>()

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  return useCallback(
    (...args: Parameters<T>) => {
      if (timerRef.current) clearTimeout(timerRef.current)
      timerRef.current = setTimeout(() => {
        callback(...args)
      }, delay)
    },
    [callback, delay]
  )
}
