import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function HeroScene() {
  const mountRef = useRef(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return undefined

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 100)
    camera.position.z = 9

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: 'high-performance' })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.25))
    renderer.setSize(window.innerWidth, window.innerHeight)
    mount.appendChild(renderer.domElement)

    const group = new THREE.Group()
    scene.add(group)

    const particleCount = window.innerWidth > 1280 ? 360 : 260
    const positions = new Float32Array(particleCount * 3)
    for (let i = 0; i < particleCount; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 18
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8
    }

    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    const material = new THREE.PointsMaterial({
      size: 0.035,
      color: 0x67e8f9,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
    })
    group.add(new THREE.Points(geometry, material))

    const shapeMaterial = new THREE.MeshBasicMaterial({ color: 0xff6b35, wireframe: true, transparent: true, opacity: 0.26 })
    const mintMaterial = new THREE.MeshBasicMaterial({ color: 0x6ee7b7, wireframe: true, transparent: true, opacity: 0.22 })

    const torus = new THREE.Mesh(new THREE.TorusGeometry(1.25, 0.18, 10, 36), shapeMaterial)
    torus.position.set(4.2, 1.4, -1.2)
    group.add(torus)

    const ico = new THREE.Mesh(new THREE.IcosahedronGeometry(1.2, 1), mintMaterial)
    ico.position.set(-4.4, -1.6, -1.6)
    group.add(ico)

    let mouseX = 0
    let mouseY = 0
    const onPointerMove = (event) => {
      mouseX = (event.clientX / window.innerWidth - 0.5) * 2
      mouseY = (event.clientY / window.innerHeight - 0.5) * 2
    }
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('resize', onResize)

    let frameId = 0
    let running = true
    const clock = new THREE.Clock()
    const animate = () => {
      if (!running) return
      const elapsed = clock.getElapsedTime()
      group.rotation.y += (mouseX * 0.12 - group.rotation.y) * 0.035
      group.rotation.x += (-mouseY * 0.08 - group.rotation.x) * 0.035
      group.position.y = Math.sin(elapsed * 0.45) * 0.18
      torus.rotation.x = elapsed * 0.28
      torus.rotation.y = elapsed * 0.18
      ico.rotation.x = -elapsed * 0.16
      ico.rotation.z = elapsed * 0.22
      renderer.render(scene, camera)
      frameId = window.requestAnimationFrame(animate)
    }
    const onVisibility = () => {
      running = !document.hidden
      if (running) animate()
    }
    document.addEventListener('visibilitychange', onVisibility)
    animate()

    return () => {
      window.cancelAnimationFrame(frameId)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVisibility)
      geometry.dispose()
      material.dispose()
      shapeMaterial.dispose()
      mintMaterial.dispose()
      renderer.dispose()
      mount.removeChild(renderer.domElement)
    }
  }, [])

  return <div ref={mountRef} className="pointer-events-none absolute inset-0 z-0 opacity-90" aria-hidden="true" />
}
