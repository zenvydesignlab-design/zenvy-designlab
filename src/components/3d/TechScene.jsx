import { Float } from '@react-three/drei'
import { memo } from 'react'
import SceneWrapper from './SceneWrapper.jsx'

const chips = [
  ['ring', [-3.2, 1.3, 0], '#67e8f9'],
  ['core', [-1.05, -0.55, -0.35], '#6ee7b7'],
  ['diamond', [1.25, 0.85, -0.2], '#ff6b35'],
  ['node', [3.15, -0.95, -0.45], '#9b87f5'],
]

function TechGeometry({ shape }) {
  if (shape === 'ring') return <torusGeometry args={[0.35, 0.08, 8, 28]} />
  if (shape === 'diamond') return <octahedronGeometry args={[0.42, 0]} />
  if (shape === 'node') return <icosahedronGeometry args={[0.38, 1]} />
  return <boxGeometry args={[0.62, 0.62, 0.08]} />
}

function TechChip({ shape, position, color, index }) {
  return (
    <Float speed={0.8 + index * 0.08} rotationIntensity={0.22} floatIntensity={0.42}>
      <group position={position} rotation={[0.14, -0.22, 0.08]}>
        <mesh>
          <TechGeometry shape={shape} />
          <meshBasicMaterial color={color} wireframe transparent opacity={0.42} />
        </mesh>
      </group>
    </Float>
  )
}

function TechScene() {
  return (
    <SceneWrapper className="tools-scene" camera={{ position: [0, 0, 6.2], fov: 48 }}>
      {chips.map(([shape, position, color], index) => (
        <TechChip key={shape} shape={shape} position={position} color={color} index={index} />
      ))}
      <Float speed={0.7} rotationIntensity={0.18} floatIntensity={0.35}>
        <mesh position={[0, 0.1, -1.35]} rotation={[0.8, 0.35, 0.25]}>
          <torusKnotGeometry args={[0.72, 0.065, 72, 8]} />
          <meshBasicMaterial color="#67e8f9" wireframe transparent opacity={0.13} />
        </mesh>
      </Float>
    </SceneWrapper>
  )
}

export default memo(TechScene)
