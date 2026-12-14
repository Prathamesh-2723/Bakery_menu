import { Suspense, lazy } from 'react'
import { Rotate3d } from 'lucide-react'
import { useCanRender3D } from '../../utils/deviceCapabilities'
import { ErrorBoundary } from '../ErrorBoundary'
import { CakeStaticFallback } from './CakeStaticFallback'

const CakeBuilderCanvas = lazy(() => import('./CakeBuilderCanvas'))

export function CakeBuilderPreview({
  tiers,
  weight,
  icingColor,
  flavourConfig,
  topping,
  message,
  eggless,
}) {
  const canRender3D = useCanRender3D()

  const fallbackEl = (
    <CakeStaticFallback
      tiers={tiers}
      icingColor={icingColor}
      dripColor={flavourConfig.dripColor}
      topping={topping}
    />
  )

  return (
    <div className="relative rounded-3xl bg-gradient-to-b from-amber-50 via-[var(--brand-surface)] to-orange-100/70 border border-amber-900/12 overflow-hidden shadow-inner">
      {/* Top badges */}
      <div className="absolute top-3 left-3 right-3 z-10 flex items-center justify-between gap-2 pointer-events-none">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-xs font-semibold text-[var(--brand-ink)] shadow-sm">
          {canRender3D ? (
            <>
              <Rotate3d className="w-3.5 h-3.5 text-[var(--brand-primary)]" aria-hidden="true" />
              <span>Drag to rotate</span>
            </>
          ) : (
            <span>Live Preview</span>
          )}
        </span>

        {eggless && (
          <span className="px-2.5 py-1 rounded-full bg-emerald-700 text-white text-[11px] font-bold uppercase tracking-wide shadow-sm">
            100% Eggless
          </span>
        )}
      </div>

      {/* 3D Canvas or Static Responsive Fallback */}
      <div className="h-72 sm:h-80 lg:h-96 w-full">
        {canRender3D ? (
          <ErrorBoundary fallback={fallbackEl}>
            <Suspense fallback={fallbackEl}>
              <CakeBuilderCanvas
                tiers={tiers}
                weight={weight}
                icingColor={icingColor}
                spongeColor={flavourConfig.spongeColor}
                dripColor={flavourConfig.dripColor}
                topping={topping}
              />
            </Suspense>
          </ErrorBoundary>
        ) : (
          fallbackEl
        )}
      </div>

      {/* HTML Cake Message Plaque Overlay */}
      <div className="px-4 pb-4 pt-1 flex flex-col items-center">
        <div
          className="min-h-[42px] max-w-full px-4 py-2 rounded-2xl bg-white/95 border border-amber-900/15 shadow-sm flex items-center justify-center text-center"
          aria-live="polite"
        >
          {message?.trim() ? (
            <p className="font-serif italic font-semibold text-sm sm:text-base text-[var(--brand-primary)] break-words">
              &ldquo;{message.trim()}&rdquo;
            </p>
          ) : (
            <p className="text-xs text-stone-500">
              Cake inscription plaque will appear here
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
