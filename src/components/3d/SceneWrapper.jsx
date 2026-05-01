import { Canvas } from '@react-three/fiber'
import { useEffect, useState } from 'react'

function hasWebGL() {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'))
  } catch {
    return false
  }
}

export default function SceneWrapper({ children, className = '', camera }) {
  const [supported, setSupported] = useState(false)

  useEffect(() => {
    setSupported(hasWebGL())
  }, [])

  if (!supported) {
    return null
  }

  return (
    <div className={`scene-canvas ${className}`} aria-hidden="true">
      <Canvas
        camera={camera}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: false, powerPreference: 'high-performance' }}
        performance={{ min: 0.35 }}
      >
        <ambientLight intensity={0.58} />
        <directionalLight position={[4, 5, 6]} intensity={0.72} />
        {children}
      </Canvas>
    </div>
  )
}
