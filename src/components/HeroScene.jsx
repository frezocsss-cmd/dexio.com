import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, RoundedBox } from '@react-three/drei'

const GREEN = '#39FF14'
const SHARDS = [
  { position: [2.25, 1.25, -1.2], size: 0.16, green: true, speed: 1.3 },
  { position: [-2.3, 1.05, -0.6], size: 0.11, green: false, speed: 0.9 },
  { position: [2.05, -1.35, 0.4], size: 0.09, green: false, speed: 1.6 },
  { position: [-2.15, -1.45, -1.1], size: 0.14, green: true, speed: 1.1 },
  { position: [0.55, 2.3, -1.5], size: 0.08, green: true, speed: 1.45 },
]

function BrandSymbol({ mouseRef, reduce }) {
  const group = useRef(null)
  const orbit = useRef(null)
  const core = useRef(null)

  useFrame((state, delta) => {
    if (!group.current) return
    const t = state.clock.elapsedTime
    const mouse = mouseRef.current
    const targetY = (reduce ? 0 : Math.sin(t * 0.32) * 0.16) + mouse.x * 0.42
    const targetX = (reduce ? 0 : Math.cos(t * 0.26) * 0.08) - mouse.y * 0.26
    const step = Math.min(1, delta * 3.2)

    group.current.rotation.y += (targetY - group.current.rotation.y) * step
    group.current.rotation.x += (targetX - group.current.rotation.x) * step
    group.current.rotation.z = Math.sin(t * 0.22) * (reduce ? 0 : 0.035)
    group.current.position.y = Math.sin(t * 0.55) * (reduce ? 0 : 0.07)

    if (orbit.current) orbit.current.rotation.z += delta * (reduce ? 0 : 0.075)
    if (core.current) core.current.rotation.y += delta * (reduce ? 0 : 0.5)
  })

  return (
    <group ref={group} scale={1.08}>
      {/* Chamfered outer frame */}
      <mesh rotation={[0, 0, Math.PI / 8]}>
        <torusGeometry args={[1.72, 0.05, 6, 8]} />
        <meshStandardMaterial
          color="#e8f2e8"
          metalness={0.88}
          roughness={0.2}
          emissive={GREEN}
          emissiveIntensity={0.22}
        />
      </mesh>

      {/* Inner hexagonal frame */}
      <mesh rotation={[0, 0, Math.PI / 6]}>
        <torusGeometry args={[1.34, 0.012, 4, 6]} />
        <meshBasicMaterial color={GREEN} transparent opacity={0.38} />
      </mesh>

      {/* Crossed axes — structure + innovation */}
      <RoundedBox args={[0.15, 2.72, 0.15]} radius={0.05} smoothness={4} rotation={[0, 0, Math.PI / 4]}>
        <meshStandardMaterial color="#e8f2e8" metalness={0.95} roughness={0.15} emissive="#c9ffc0" emissiveIntensity={0.22} />
      </RoundedBox>
      <RoundedBox args={[0.15, 2.72, 0.15]} radius={0.05} smoothness={4} rotation={[0, 0, -Math.PI / 4]}>
        <meshStandardMaterial color={GREEN} metalness={0.5} roughness={0.25} emissive={GREEN} emissiveIntensity={1.75} />
      </RoundedBox>

      {/* Core */}
      <mesh ref={core}>
        <octahedronGeometry args={[0.27, 0]} />
        <meshStandardMaterial color="#0a100a" metalness={0.85} roughness={0.2} emissive={GREEN} emissiveIntensity={0.9} flatShading />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.075, 16, 16]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>

      {/* Orbit ring */}
      <mesh ref={orbit} rotation={[Math.PI / 2.5, 0.15, 0]}>
        <torusGeometry args={[2.45, 0.006, 4, 80]} />
        <meshBasicMaterial color={GREEN} transparent opacity={0.32} />
      </mesh>

      {SHARDS.map((shard, index) => (
        <Float
          key={index}
          speed={reduce ? 0 : shard.speed}
          rotationIntensity={reduce ? 0 : 0.8}
          floatIntensity={reduce ? 0 : 0.9}
          floatingRange={[-0.12, 0.12]}
        >
          <mesh position={shard.position} rotation={[index * 0.7, index * 1.1, 0]}>
            <octahedronGeometry args={[shard.size, 0]} />
            <meshStandardMaterial
              color={shard.green ? '#123012' : '#dbe6db'}
              metalness={0.8}
              roughness={0.25}
              emissive={shard.green ? GREEN : '#ffffff'}
              emissiveIntensity={shard.green ? 1.1 : 0.12}
              flatShading
            />
          </mesh>
        </Float>
      ))}
    </group>
  )
}

function Scene({ mouseRef, reduce }) {
  return (
    <>
      <ambientLight intensity={0.55} />
      <directionalLight position={[-4, 5, 6]} intensity={2.4} color="#ffffff" />
      <pointLight position={[4, 1, 3]} intensity={26} distance={14} decay={2} color={GREEN} />
      <pointLight position={[-3, -4, 2]} intensity={12} distance={12} decay={2} color="#7dff66" />
      <BrandSymbol mouseRef={mouseRef} reduce={reduce} />
    </>
  )
}

export default function HeroScene({ mouseRef, active = true, reduce = false, onReady }) {
  return (
    <Canvas
      className="hero-canvas"
      camera={{ position: [0, 0, 7.4], fov: 38 }}
      dpr={[1, 1.75]}
      frameloop={reduce ? 'demand' : active ? 'always' : 'never'}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0)
        gl.toneMappingExposure = 1.15
        onReady?.()
      }}
    >
      <Scene mouseRef={mouseRef} reduce={reduce} />
    </Canvas>
  )
}
