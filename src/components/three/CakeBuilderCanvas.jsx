import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'

const SPRINKLE_COLORS = ['#EF4444', '#F59E0B', '#10B981', '#3B82F6', '#EC4899', '#8B5CF6']

function InvalidateOnPropChange({ depsKey }) {
  const { invalidate } = useThree()
  useEffect(() => {
    invalidate()
  }, [depsKey, invalidate])
  return null
}

function ProceduralCustomCake({
  tiers = 1,
  weight = 1,
  icingColor = '#FFF4E0',
  spongeColor = '#4A2511',
  dripColor = '#2B1408',
  topping = 'cherries',
}) {
  // Subtle scale adjustment from weight (0.5 kg -> 0.86, 5 kg -> 1.18)
  const weightScale = 0.83 + Math.min(Math.max(weight, 0.5), 5) * 0.07

  const tierConfigs = useMemo(() => {
    if (tiers === 1) {
      return [{ radius: 1.15, height: 0.78, y: -0.22 }]
    }
    if (tiers === 2) {
      return [
        { radius: 1.2, height: 0.72, y: -0.34 },
        { radius: 0.82, height: 0.62, y: 0.33 },
      ]
    }
    return [
      { radius: 1.24, height: 0.62, y: -0.46 },
      { radius: 0.9, height: 0.56, y: 0.13 },
      { radius: 0.58, height: 0.5, y: 0.66 },
    ]
  }, [tiers])

  const topTier = tierConfigs[tierConfigs.length - 1]
  const topSurfaceY = topTier.y + topTier.height / 2

  const cherries = useMemo(() => {
    const count = Math.max(4, Math.round(topTier.radius * 8))
    const r = topTier.radius * 0.66
    return Array.from({ length: count }, (_, i) => {
      const a = (i / count) * Math.PI * 2
      return [Math.cos(a) * r, topSurfaceY + 0.085, Math.sin(a) * r]
    })
  }, [topTier.radius, topSurfaceY])

  const sprinkles = useMemo(() => {
    const items = []
    const count = 32
    for (let i = 0; i < count; i += 1) {
      // Deterministic golden-angle scatter so sprinkles never jump on re-render
      const angle = i * 2.39996
      const dist = Math.sqrt((i + 0.5) / count) * (topTier.radius * 0.82)
      items.push({
        pos: [Math.cos(angle) * dist, topSurfaceY + 0.025, Math.sin(angle) * dist],
        rotY: angle,
        color: SPRINKLE_COLORS[i % SPRINKLE_COLORS.length],
      })
    }
    return items
  }, [topTier.radius, topSurfaceY])

  const pearlsBottom = useMemo(() => {
    const r = tierConfigs[0].radius + 0.02
    const y = tierConfigs[0].y - tierConfigs[0].height / 2 + 0.05
    const count = 20
    return Array.from({ length: count }, (_, i) => {
      const a = (i / count) * Math.PI * 2
      return [Math.cos(a) * r, y, Math.sin(a) * r]
    })
  }, [tierConfigs])

  return (
    <group scale={weightScale} position={[0, -0.05, 0]}>
      {/* Cake Board / Pedestal */}
      <mesh position={[0, tierConfigs[0].y - tierConfigs[0].height / 2 - 0.05, 0]}>
        <cylinderGeometry args={[tierConfigs[0].radius + 0.28, tierConfigs[0].radius + 0.3, 0.08, 42]} />
        <meshStandardMaterial color="#EFE3D0" roughness={0.35} metalness={0.08} />
      </mesh>
      <mesh
        position={[0, tierConfigs[0].y - tierConfigs[0].height / 2 - 0.01, 0]}
        rotation={[Math.PI / 2, 0, 0]}
      >
        <torusGeometry args={[tierConfigs[0].radius + 0.28, 0.03, 12, 48]} />
        <meshStandardMaterial color="#D4B892" roughness={0.3} metalness={0.25} />
      </mesh>

      {/* Stacked Tiers */}
      {tierConfigs.map((tier, idx) => (
        <group key={idx} position={[0, tier.y, 0]}>
          {/* Inner sponge visible band hint at base */}
          <mesh position={[0, -tier.height / 2 + 0.04, 0]}>
            <cylinderGeometry args={[tier.radius + 0.005, tier.radius + 0.005, 0.06, 40]} />
            <meshStandardMaterial color={spongeColor} roughness={0.75} />
          </mesh>

          {/* Main Frosted Tier */}
          <mesh>
            <cylinderGeometry args={[tier.radius, tier.radius + 0.015, tier.height, 44]} />
            <meshStandardMaterial color={icingColor} roughness={0.48} />
          </mesh>

          {/* Top Flavour Glaze / Drip Collar */}
          <mesh position={[0, tier.height / 2 - 0.04, 0]}>
            <cylinderGeometry args={[tier.radius + 0.012, tier.radius + 0.012, 0.09, 44]} />
            <meshStandardMaterial color={dripColor} roughness={0.32} />
          </mesh>

          {/* Piped Icing Ring */}
          <mesh position={[0, tier.height / 2 + 0.01, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[tier.radius - 0.04, 0.045, 12, 40]} />
            <meshStandardMaterial color={icingColor} roughness={0.42} />
          </mesh>
        </group>
      ))}

      {/* Bottom Pearl Border */}
      {pearlsBottom.map((pos, i) => (
        <mesh key={i} position={pos}>
          <sphereGeometry args={[0.055, 12, 12]} />
          <meshStandardMaterial color={icingColor} roughness={0.4} />
        </mesh>
      ))}

      {/* Toppings */}
      {topping === 'cherries' && (
        <group>
          {cherries.map((pos, i) => (
            <group key={i} position={pos}>
              <mesh>
                <sphereGeometry args={[0.085, 16, 16]} />
                <meshStandardMaterial color="#C81E2B" roughness={0.22} metalness={0.05} />
              </mesh>
              <mesh position={[0, 0.09, 0]}>
                <cylinderGeometry args={[0.009, 0.012, 0.05, 8]} />
                <meshStandardMaterial color="#3F6212" roughness={0.7} />
              </mesh>
            </group>
          ))}
          {/* Center cherry */}
          <group position={[0, topSurfaceY + 0.095, 0]}>
            <mesh>
              <sphereGeometry args={[0.095, 16, 16]} />
              <meshStandardMaterial color="#DC2626" roughness={0.22} />
            </mesh>
            <mesh position={[0, 0.095, 0]}>
              <cylinderGeometry args={[0.01, 0.013, 0.06, 8]} />
              <meshStandardMaterial color="#3F6212" roughness={0.7} />
            </mesh>
          </group>
        </group>
      )}

      {topping === 'sprinkles' && (
        <group>
          {sprinkles.map((s, i) => (
            <mesh key={i} position={s.pos} rotation={[Math.PI / 2, 0, s.rotY]}>
              <cylinderGeometry args={[0.018, 0.018, 0.09, 8]} />
              <meshStandardMaterial color={s.color} roughness={0.35} />
            </mesh>
          ))}
        </group>
      )}
    </group>
  )
}

export default function CakeBuilderCanvas({
  tiers,
  weight,
  icingColor,
  spongeColor,
  dripColor,
  topping,
}) {
  const controlsRef = useRef(null)
  const depsKey = `${tiers}-${weight}-${icingColor}-${spongeColor}-${dripColor}-${topping}`

  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop="demand"
      camera={{ position: [0, 1.55, 4.35], fov: 36 }}
      gl={{ antialias: true, alpha: true }}
      className="w-full h-full cursor-grab active:cursor-grabbing touch-pan-y"
    >
      <InvalidateOnPropChange depsKey={depsKey} />
      <ambientLight intensity={1.25} color="#FFF8F0" />
      <directionalLight position={[4, 6, 4]} intensity={1.55} color="#FFFBEB" />
      <directionalLight position={[-4, 3, -3]} intensity={0.65} color="#FDE68A" />
      <ProceduralCustomCake
        tiers={tiers}
        weight={weight}
        icingColor={icingColor}
        spongeColor={spongeColor}
        dripColor={dripColor}
        topping={topping}
      />
      <OrbitControls
        ref={controlsRef}
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.08}
        minPolarAngle={Math.PI / 5}
        maxPolarAngle={Math.PI / 2.05}
      />
    </Canvas>
  )
}
