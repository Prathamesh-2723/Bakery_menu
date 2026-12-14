import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import SHOP_CONFIG from '../../config/shop'

function ProceduralHeroCake({ pointerRef }) {
  const groupRef = useRef(null)
  const flameRef = useRef(null)

  const pearlsBottom = useMemo(() => {
    const count = 18
    return Array.from({ length: count }, (_, i) => {
      const angle = (i / count) * Math.PI * 2
      return [Math.cos(angle) * 1.18, -0.58, Math.sin(angle) * 1.18]
    })
  }, [])

  const berriesTop = useMemo(() => {
    const count = 7
    return Array.from({ length: count }, (_, i) => {
      const angle = (i / count) * Math.PI * 2
      return [Math.cos(angle) * 0.56, 0.78, Math.sin(angle) * 0.56]
    })
  }, [])

  useFrame((state, delta) => {
    if (!groupRef.current) return
    const t = state.clock.elapsedTime
    // Slow ambient rotation + gentle float
    groupRef.current.rotation.y += delta * 0.35
    groupRef.current.position.y = Math.sin(t * 1.4) * 0.06 - 0.1

    // Subtle pointer parallax tilt
    const targetTiltX = (pointerRef.current?.y || 0) * 0.08 + 0.14
    const targetTiltZ = -(pointerRef.current?.x || 0) * 0.08
    groupRef.current.rotation.x += (targetTiltX - groupRef.current.rotation.x) * 0.06
    groupRef.current.rotation.z += (targetTiltZ - groupRef.current.rotation.z) * 0.06

    if (flameRef.current) {
      const flicker = 1 + Math.sin(t * 14) * 0.08
      flameRef.current.scale.set(1, flicker, 1)
    }
  })

  return (
    <group ref={groupRef} position={[0, -0.1, 0]}>
      {/* Cake Stand Pedestal */}
      <mesh position={[0, -0.78, 0]} receiveShadow>
        <cylinderGeometry args={[1.45, 1.45, 0.08, 40]} />
        <meshStandardMaterial color="#EFE3D0" roughness={0.35} metalness={0.08} />
      </mesh>
      <mesh position={[0, -0.74, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.44, 0.035, 12, 48]} />
        <meshStandardMaterial color="#D9C3A3" roughness={0.3} metalness={0.2} />
      </mesh>
      <mesh position={[0, -1.02, 0]}>
        <cylinderGeometry args={[0.26, 0.38, 0.44, 28]} />
        <meshStandardMaterial color="#DFCBB0" roughness={0.4} />
      </mesh>

      {/* Bottom Tier Sponge + Cream */}
      <mesh position={[0, -0.32, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.18, 1.2, 0.82, 42]} />
        <meshStandardMaterial color="#FFF4E2" roughness={0.55} />
      </mesh>
      {/* Chocolate Ganache Collar on Bottom Tier */}
      <mesh position={[0, 0.01, 0]}>
        <cylinderGeometry args={[1.2, 1.2, 0.18, 42]} />
        <meshStandardMaterial color={SHOP_CONFIG.colors.primary} roughness={0.35} />
      </mesh>
      {/* Cream Pearls around bottom base */}
      {pearlsBottom.map((pos, idx) => (
        <mesh key={idx} position={pos}>
          <sphereGeometry args={[0.075, 14, 14]} />
          <meshStandardMaterial color="#FFF8EE" roughness={0.45} />
        </mesh>
      ))}

      {/* Top Tier */}
      <mesh position={[0, 0.39, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.78, 0.8, 0.64, 40]} />
        <meshStandardMaterial color="#F8D8D8" roughness={0.5} />
      </mesh>
      {/* Piped Icing Ring on Top Tier */}
      <mesh position={[0, 0.71, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.74, 0.055, 14, 42]} />
        <meshStandardMaterial color="#FFF8EE" roughness={0.4} />
      </mesh>

      {/* Berries Ring on Top */}
      {berriesTop.map((pos, idx) => (
        <group key={idx} position={pos}>
          <mesh castShadow>
            <sphereGeometry args={[0.1, 16, 16]} />
            <meshStandardMaterial color="#C81E2B" roughness={0.25} metalness={0.05} />
          </mesh>
          <mesh position={[0, 0.1, 0]}>
            <cylinderGeometry args={[0.01, 0.015, 0.06, 8]} />
            <meshStandardMaterial color="#3F6212" roughness={0.7} />
          </mesh>
        </group>
      ))}

      {/* Center Candle */}
      <mesh position={[0, 0.9, 0]}>
        <cylinderGeometry args={[0.04, 0.045, 0.4, 14]} />
        <meshStandardMaterial color={SHOP_CONFIG.colors.accent} roughness={0.4} />
      </mesh>
      <mesh ref={flameRef} position={[0, 1.18, 0]}>
        <coneGeometry args={[0.05, 0.15, 14]} />
        <meshStandardMaterial
          color="#FDE047"
          emissive="#F59E0B"
          emissiveIntensity={1.6}
          roughness={0.2}
        />
      </mesh>
    </group>
  )
}

export default function HeroCakeCanvas({ isInView = true }) {
  const pointerRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const onMove = (e) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1
      const ny = (e.clientY / window.innerHeight) * 2 - 1
      pointerRef.current = { x: nx, y: ny }
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop={isInView ? 'always' : 'demand'}
      camera={{ position: [0, 1.25, 4.1], fov: 36 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      className="w-full h-full touch-pan-y"
    >
      <ambientLight intensity={1.15} color="#FFF7ED" />
      <directionalLight position={[4, 6, 4]} intensity={1.6} color="#FFFBEB" />
      <directionalLight position={[-4, 3, -3]} intensity={0.6} color="#FDE68A" />
      <pointLight position={[0, 2.1, 0.5]} intensity={0.9} color="#FBBF24" distance={5} />
      <ProceduralHeroCake pointerRef={pointerRef} />
    </Canvas>
  )
}
