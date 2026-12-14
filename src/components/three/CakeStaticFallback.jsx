import SHOP_CONFIG from '../../config/shop'

/**
 * Lightweight SVG fallback for Hero & Customizer when 3D is loading,
 * WebGL is unavailable, device is low-end, or prefers-reduced-motion is set.
 */
export function CakeStaticFallback({
  tiers = 2,
  icingColor = '#FFF4E0',
  dripColor = '#4A2511',
  topping = 'cherries',
  className = '',
}) {
  return (
    <div
      className={`w-full h-full flex items-center justify-center select-none ${className}`}
      aria-label="Handcrafted multi-tier celebration cake illustration"
    >
      <svg
        viewBox="0 0 260 240"
        className="w-56 h-52 sm:w-64 sm:h-60 drop-shadow-[0_18px_28px_rgba(88,28,12,0.16)]"
        role="img"
        aria-hidden="true"
      >
        {/* Pedestal stand */}
        <ellipse cx="130" cy="206" rx="90" ry="13" fill="#E7D7C1" />
        <rect x="116" y="206" width="28" height="16" rx="4" fill="#D4BEA0" />
        <ellipse cx="130" cy="224" rx="44" ry="7" fill="#C9B190" />

        {/* Bottom Tier (always shown) */}
        <g>
          <rect
            x="54"
            y="142"
            width="152"
            height="58"
            rx="12"
            fill={icingColor}
            stroke="#00000014"
            strokeWidth="2"
          />
          <path
            d="M54 150 Q73 166 92 150 T130 150 T168 150 T206 150 L206 142 Q206 138 198 138 L62 138 Q54 138 54 142 Z"
            fill={dripColor}
            opacity="0.9"
          />
        </g>

        {/* Middle Tier (tiers >= 2) */}
        {tiers >= 2 && (
          <g>
            <rect
              x="74"
              y="92"
              width="112"
              height="48"
              rx="10"
              fill={icingColor}
              stroke="#00000014"
              strokeWidth="2"
            />
            <path
              d="M74 99 Q90 112 106 99 T138 99 T170 99 T186 99 L186 91 Q186 88 178 88 L82 88 Q74 88 74 91 Z"
              fill={dripColor}
              opacity="0.9"
            />
          </g>
        )}

        {/* Top Tier (tiers === 3) */}
        {tiers >= 3 && (
          <g>
            <rect
              x="94"
              y="48"
              width="72"
              height="42"
              rx="9"
              fill={icingColor}
              stroke="#00000014"
              strokeWidth="2"
            />
            <path
              d="M94 55 Q106 66 118 55 T142 55 T166 55 L166 47 Q166 44 158 44 L102 44 Q94 44 94 47 Z"
              fill={dripColor}
              opacity="0.9"
            />
          </g>
        )}

        {/* Toppings */}
        {(() => {
          const topY = tiers === 3 ? 44 : tiers === 2 ? 88 : 138
          if (topping === 'cherries') {
            return (
              <g>
                <circle cx="108" cy={topY - 4} r="7" fill="#B91C1C" />
                <circle cx="130" cy={topY - 7} r="8" fill="#DC2626" />
                <circle cx="152" cy={topY - 4} r="7" fill="#B91C1C" />
              </g>
            )
          }
          if (topping === 'sprinkles') {
            return (
              <g strokeLinecap="round" strokeWidth="4">
                <line x1="104" y1={topY - 3} x2="112" y2={topY - 7} stroke="#F59E0B" />
                <line x1="124" y1={topY - 6} x2="134" y2={topY - 4} stroke="#EC4899" />
                <line x1="145" y1={topY - 5} x2="154" y2={topY - 8} stroke="#10B981" />
                <line x1="115" y1={topY - 9} x2="122" y2={topY - 12} stroke="#3B82F6" />
              </g>
            )
          }
          return null
        })()}

        {/* Brand accent ring */}
        <circle
          cx="130"
          cy="18"
          r="4"
          fill={SHOP_CONFIG.colors.accent}
          opacity="0.65"
        />
      </svg>
    </div>
  )
}
