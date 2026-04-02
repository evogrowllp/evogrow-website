"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

export function ShaderAnimation() {
  const containerRef = useRef<HTMLDivElement>(null)
  const sceneRef = useRef<{
    camera: THREE.Camera | null
    scene: THREE.Scene | null
    renderer: THREE.WebGLRenderer | null
    uniforms: any
    animationId: number | null
  }>({
    camera: null,
    scene: null,
    renderer: null,
    uniforms: null,
    animationId: null,
  })

  useEffect(() => {
    if (containerRef.current) {
      initThreeJS()
    }

    return () => {
      // Cleanup
      if (sceneRef.current.animationId) {
        cancelAnimationFrame(sceneRef.current.animationId)
      }
      if (sceneRef.current.renderer) {
        sceneRef.current.renderer.dispose()
      }
    }
  }, [])

  const initThreeJS = () => {
    if (!containerRef.current) return

    const container = containerRef.current
    container.innerHTML = ""

    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)
    const scene = new THREE.Scene()
    const geometry = new THREE.PlaneGeometry(2, 2)
    const uniforms = {
      time: { value: 0.0 },
      resolution: { value: new THREE.Vector2() },
    }

    const vertexShader = `
      void main() {
        gl_Position = vec4( position, 1.0 );
      }
    `

    const fragmentShader = `
      uniform float time;
      uniform vec2 resolution;

      void main() {
        vec2 uv = (gl_FragCoord.xy * 2.0 - resolution.xy) / min(resolution.x, resolution.y);
        
        float t = time * 0.5;
        
        // Neon color palette
        vec3 colorA = vec3(0.0, 0.95, 1.0); // Cyan (Primary)
        vec3 colorB = vec3(0.75, 0.0, 1.0); // Purple (Accent)
        vec3 colorC = vec3(0.0, 0.1, 1.0);  // Deep Blue
        
        // Triple wave intensities
        float w1 = 0.015 / abs(uv.y + sin(uv.x * 1.5 + t) * 0.35);
        float w2 = 0.015 / abs(uv.y + sin(uv.x * 1.6 + t + 1.2) * 0.38);
        float w3 = 0.015 / abs(uv.y + sin(uv.x * 1.4 + t + 2.4) * 0.42);
        
        // Map intensities to the new color palette
        vec3 finalColor = (w1 * colorA) + (w2 * colorB) + (w3 * colorC);
        
        // Add subtle glow blend
        finalColor += (w1 * w2 + w2 * w3 + w1 * w3) * 0.3;
        
        gl_FragColor = vec4(finalColor, 1.0);
      }
    `

    const material = new THREE.ShaderMaterial({
      uniforms: uniforms,
      vertexShader: vertexShader,
      fragmentShader: fragmentShader,
    })

    const mesh = new THREE.Mesh(geometry, material)
    scene.add(mesh)

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    renderer.setPixelRatio(window.devicePixelRatio)
    container.appendChild(renderer.domElement)

    sceneRef.current = {
      camera,
      scene,
      renderer,
      uniforms,
      animationId: null,
    }

    const onWindowResize = () => {
      const rect = container.getBoundingClientRect()
      renderer.setSize(rect.width, rect.height)
      uniforms.resolution.value.x = rect.width
      uniforms.resolution.value.y = rect.height
    }

    onWindowResize()
    window.addEventListener("resize", onWindowResize, false)

    const animate = () => {
      sceneRef.current.animationId = requestAnimationFrame(animate)
      uniforms.time.value += 0.02
      renderer.render(scene, camera)
    }

    animate()
  }

  return (
    <div
      ref={containerRef}
      className="w-full h-full fixed inset-0 pointer-events-none" 
      style={{ zIndex: -1 }}
    />
  )
}
