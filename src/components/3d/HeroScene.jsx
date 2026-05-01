import { Float, Points, PointMaterial } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { memo, useMemo, useRef } from 'react'
import SceneWrapper from './SceneWrapper.jsx'

function HeroObjects() {
  const group = useRef()
  const particles = useMemo(() => {
    const positions = new Float32Array(280 * 3)

    for (let i = 0; i < 280; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 12
      positions[i * 3 + 1] = (Math.random() - 0.5) * 7
      positions[i * 3 + 2] = (Math.random() - 0.5) * 5
    }

    return positions
  }, [])

  useFrame(({ clock, pointer }) => {
    if (!group.current) return

    const elapsed = clock.getElapsedTime()
    group.current.rotation.y += (pointer.x * 0.1 - group.current.rotation.y) * 0.025
    group.current.rotation.x += (-pointer.y * 0.06 - group.current.rotation.x) * 0.025
    group.current.position.y = Math.sin(elapsed * 0.38) * 0.16
  })

  return (
    <group ref={group} position={[0.8, 0, 0]}>
      <Points positions={particles} stride={3} frustumCulled>
        <PointMaterial color="#67e8f9" size={0.035} transparent opacity={0.5} depthWrite={false} />
      </Points>
      <Float speed={1.15} rotationIntensity={0.35} floatIntensity={0.42}>
        <mesh position={[3.7, 1.25, -1.15]} rotation={[0.45, 0.2, -0.28]}>
          <torusGeometry args={[1.08, 0.14, 10, 34]} />
          <meshBasicMaterial color="#ff6b35" wireframe transparent opacity={0.24} />
        </mesh>
      </Float>
      <Float speed={0.9} rotationIntensity={0.28} floatIntensity={0.35}>
        <mesh position={[-3.65, -1.25, -1.6]} rotation={[0.24, -0.34, 0.18]}>
          <icosahedronGeometry args={[1.05, 1]} />
          <meshBasicMaterial color="#6ee7b7" wireframe transparent opacity={0.22} />
        </mesh>
      </Float>
      <Float speed={0.75} rotationIntensity={0.2} floatIntensity={0.28}>
        <mesh position={[1.5, -2.15, -2.2]} rotation={[0.4, 0.3, 0.1]}>
          <octahedronGeometry args={[0.7, 0]} />
          <meshBasicMaterial color="#9b87f5" wireframe transparent opacity={0.18} />
        </mesh>
      </Float>
    </group>
  )
}

function HeroScene() {
  return (
    <SceneWrapper className="hero-scene" camera={{ position: [0, 0, 8.4], fov: 52 }}>
      <HeroObjects />
    </SceneWrapper>
  )
}

export default memo(HeroScene)
