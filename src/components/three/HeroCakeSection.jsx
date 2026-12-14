import { Suspense, lazy, useEffect, useRef, useState } from 'react'
import { useCanRender3D } from '../../utils/deviceCapabilities'
import { ErrorBoundary } from '../ErrorBoundary'
import { CakeStaticFallback } from './CakeStaticFallback'

const HeroCakeCanvas = lazy(() => import('./HeroCakeCanvas'))

export function HeroCakeSection() {
  const canRender3D = useCanRender3D()
  const containerRef = useRef(null)
  const [isInView, setIsInView] = useState(true)

  useEffect(() => {
    const node = containerRef.current
    if (!node || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.05 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={containerRef}
      className="relative w-full h-60 sm:h-72 lg:h-80 flex items-center justify-center"
    >
      {canRender3D ? (
        <ErrorBoundary fallback={<CakeStaticFallback />}>
          <Suspense fallback={<CakeStaticFallback />}>
            <HeroCakeCanvas isInView={isInView} />
          </Suspense>
        </ErrorBoundary>
      ) : (
        <CakeStaticFallback />
      )}
    </div>
  )
}
