import { useEffect, useRef, useState } from "react"
import * as THREE from "three"
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js"

type ThreeSceneProps = {
  modelUrl?: string
}

export default function ThreeScene({ modelUrl }: ThreeSceneProps) {
  const mountRef = useRef<HTMLDivElement>(null)
  const [unavailable, setUnavailable] = useState(false)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100)
    camera.position.set(0, 0.2, 6.5)

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    } catch {
      setUnavailable(true)
      return
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor(0x000000, 0)
    renderer.outputColorSpace = THREE.SRGBColorSpace
    mount.appendChild(renderer.domElement)

    const root = new THREE.Group()
    scene.add(root)

    const material = new THREE.MeshStandardMaterial({
      color: 0xe0217b,
      roughness: 0.32,
      metalness: 0.12,
      flatShading: true,
    })
    const wireMaterial = new THREE.MeshBasicMaterial({
      color: 0x111111,
      wireframe: true,
      transparent: true,
      opacity: 0.28,
    })
    const fallback = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.55, 2),
      material,
    )
    const wireframe = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.72, 2),
      wireMaterial,
    )
    root.add(fallback, wireframe)

    scene.add(new THREE.HemisphereLight(0xffffff, 0x777777, 2.8))
    const keyLight = new THREE.DirectionalLight(0xffffff, 4)
    keyLight.position.set(3, 4, 5)
    scene.add(keyLight)

    if (modelUrl) {
      new GLTFLoader().load(
        modelUrl,
        (gltf) => {
          root.clear()
          gltf.scene.scale.setScalar(1.6)
          root.add(gltf.scene)
        },
        undefined,
        () => {
          // The procedural object remains visible if the optional model cannot load.
        },
      )
    }

    const pointer = new THREE.Vector2()
    const targetRotation = new THREE.Vector2()
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches

    const handlePointerMove = (event: PointerEvent) => {
      const bounds = mount.getBoundingClientRect()
      pointer.x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1
      pointer.y = -(((event.clientY - bounds.top) / bounds.height) * 2 - 1)
      targetRotation.set(pointer.y * 0.35, pointer.x * 0.6)
    }

    const resize = () => {
      const { width, height } = mount.getBoundingClientRect()
      renderer.setSize(width, height, false)
      camera.aspect = width / height
      camera.updateProjectionMatrix()
    }

    const observer = new ResizeObserver(resize)
    observer.observe(mount)
    mount.addEventListener("pointermove", handlePointerMove)
    resize()

    let frame = 0
    const animate = () => {
      frame = requestAnimationFrame(animate)
      if (!prefersReducedMotion) {
        root.rotation.x += (targetRotation.x - root.rotation.x) * 0.05
        root.rotation.y += (targetRotation.y - root.rotation.y) * 0.05 + 0.0025
      }
      renderer.render(scene, camera)
    }
    animate()

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      mount.removeEventListener("pointermove", handlePointerMove)
      renderer.dispose()
      root.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose()
          const materials = Array.isArray(object.material)
            ? object.material
            : [object.material]
          materials.forEach((item) => item.dispose())
        }
      })
      mount.removeChild(renderer.domElement)
    }
  }, [modelUrl])

  return (
    <div
      ref={mountRef}
      className="three-mount"
      role="img"
      aria-label="Objeto geométrico rosa en 3D"
    >
      {unavailable && <span className="three-fallback" aria-hidden="true" />}
    </div>
  )
}
