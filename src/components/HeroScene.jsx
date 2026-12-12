import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'
import { useTheme } from '../theme/ThemeContext'

const GREEN = '#6BFF00'

// Exact vector points from the official DEXIO mark in src/assets/Log.pdf,
// converted to SVG space and normalised around the centre of the artwork.
const LOGO_PATHS = [
  [[456.478, 330.63], [268.5, 439.159], [268.5, 352.106], [456.478, 243.577]],
  [[665.578, 577.291], [467.039, 691.345], [388.891, 646.991], [665.578, 489.427]],
  [[477.177, 331.863], [477.177, 243.155], [666, 351.717], [666, 465.203], [590.386, 508.859], [590.386, 396.072]],
  [[268.5, 577.714], [268.5, 461.97], [343.269, 419.727], [343.269, 533.082], [444.228, 591.371], [368.192, 635.271]],
]

const SHARDS = [
  { position: [2.35, 1.35, -1.2], size: 0.15, green: true, speed: 1.3 },
  { position: [-2.4, 1.1, -0.6], size: 0.1, green: false, speed: 0.9 },
  { position: [2.2, -1.45, 0.4], size: 0.085, green: false, speed: 1.6 },
  { position: [-2.25, -1.5, -1.1], size: 0.13, green: true, speed: 1.1 },
  { position: [0.6, 2.4, -1.5], size: 0.075, green: true, speed: 1.45 },
]

function buildShapes() {
  const all = LOGO_PATHS.flat()
  const minX = Math.min(...all.map((p) => p[0]))
  const maxX = Math.max(...all.map((p) => p[0]))
  const minY = Math.min(...all.map((p) => p[1]))
  const maxY = Math.max(...all.map((p) => p[1]))
  const cx = (minX + maxX) / 2
  const cy = (minY + maxY) / 2
  const scale = 4.15 / (maxY - minY)

  return LOGO_PATHS.map((points) => {
    const shape = new THREE.Shape()
    points.forEach(([x, y], index) => {
      const px = (x - cx) * scale
      const py = (cy - y) * scale
      if (index === 0) shape.moveTo(px, py)
      else shape.lineTo(px, py)
    })
    shape.closePath()
    return shape
  })
}

function BrandSymbol({ mouseRef, reduce, lowPower = false }) {
  const { theme } = useTheme()
  const markColor = theme === 'light' ? '#2eb80f' : GREEN
  const group = useRef(null)
  const orbit = useRef(null)
  const shapes = useMemo(() => buildShapes(), [])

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
    group.current.position.y = Math.sin(t * 0.55) * (reduce ? 0 : 0.06)

    if (orbit.current) orbit.current.rotation.z += delta * (reduce ? 0 : 0.075)
  })

  return (
    <group ref={group}>
      {shapes.map((shape, index) => (
        <mesh key={index}>
          <extrudeGeometry
            args={[shape, { depth: 0.16, bevelEnabled: true, bevelThickness: 0.022, bevelSize: 0.022, bevelSegments: 2, curveSegments: 1 }]}
          />
          <meshStandardMaterial
            color={markColor}
            metalness={0.55}
            roughness={0.28}
            emissive={markColor}
            emissiveIntensity={0.45}
            flatShading
          />
        </mesh>
      ))}

      <mesh ref={orbit} rotation={[Math.PI / 2.5, 0.15, 0]}>
        <torusGeometry args={[2.45, 0.006, 4, 80]} />
        <meshBasicMaterial color={GREEN} transparent opacity={0.3} />
      </mesh>

      {(lowPower ? SHARDS.slice(0, 3) : SHARDS).map((shard, index) => (
        <Float
          key={index}
          speed={reduce ? 0 : shard.speed}
          rotationIntensity={reduce ? 0 : lowPower ? 0.35 : 0.8}
          floatIntensity={reduce ? 0 : lowPower ? 0.4 : 0.9}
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

function Scene({ mouseRef, reduce, lowPower }) {
  const keyLight = useRef(null)

  useFrame(() => {
    if (!keyLight.current) return
    const mouse = mouseRef.current
    keyLight.current.position.x = 4 + (reduce ? 0 : mouse.x * 1.6)
    keyLight.current.position.y = 1 - (reduce ? 0 : mouse.y * 1.2)
  })

  return (
    <>
      <ambientLight intensity={0.35} />
      <directionalLight position={[-4, 5, 6]} intensity={1.4} color="#ffffff" />
      <pointLight ref={keyLight} position={[4, 1, 3]} intensity={16} distance={14} decay={2} color={GREEN} />
      <pointLight position={[-3, -4, 2]} intensity={8} distance={12} decay={2} color="#9cff77" />
      <BrandSymbol mouseRef={mouseRef} reduce={reduce} lowPower={lowPower} />
    </>
  )
}

export default function HeroScene({ mouseRef, active = true, reduce = false, lowPower = false, onReady }) {
  return (
    <Canvas
      className="hero-canvas"
      camera={{ position: [0, 0, 7.4], fov: 38 }}
      dpr={lowPower ? [1, 1.25] : [1, 1.75]}
      frameloop={reduce ? 'demand' : active ? 'always' : 'never'}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0)
        gl.toneMappingExposure = 0.95
        onReady?.()
      }}
    >
      <Scene mouseRef={mouseRef} reduce={reduce} lowPower={lowPower} />
    </Canvas>
  )
}
