import { useEffect, useState } from 'react'

export function checkWebGLSupport() {
  if (typeof window === 'undefined') return false
  try {
    const canvas = document.createElement('canvas')
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') ||
          canvas.getContext('webgl') ||
          canvas.getContext('experimental-webgl')),
    )
  } catch {
    return false
  }
}

export function isLowEndDevice() {
  if (typeof navigator === 'undefined') return false
  const cores = navigator.hardwareConcurrency
  const memory = navigator.deviceMemory
  const connection = navigator.connection
  if (connection && connection.saveData) return true
  if (typeof cores === 'number' && cores <= 2) return true
  if (typeof memory === 'number' && memory <= 2) return true
  return false
}

export function useCanRender3D() {
  const [canRender, setCanRender] = useState(false)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const evaluate = () => {
      const reducedMotion = mediaQuery.matches
      const hasWebGL = checkWebGLSupport()
      const lowEnd = isLowEndDevice()
      setCanRender(!reducedMotion && hasWebGL && !lowEnd)
    }

    evaluate()
    mediaQuery.addEventListener?.('change', evaluate)
    return () => mediaQuery.removeEventListener?.('change', evaluate)
  }, [])

  return canRender
}
