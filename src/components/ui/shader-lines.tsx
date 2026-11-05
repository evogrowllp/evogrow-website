"use client"

import { useEffect, useRef, useState } from "react"
import * as THREE from "three"

interface ShaderAnimationProps {
  embedded?: boolean;
  className?: string;
}

interface ShaderUniforms {
  time: THREE.IUniform<number>;
  resolution: THREE.IUniform<THREE.Vector2>;
}

export function ShaderAnimation({ embedded = false, className = "" }: ShaderAnimationProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [webGLError, setWebGLError] = useState(false)

  const sceneRef = useRef<{
    camera: THREE.Camera | null;
    scene: THREE.Scene | null;
    renderer: THREE.WebGLRenderer | null;
    geometry: THREE.BufferGeometry | null;
    material: THREE.ShaderMaterial | null;
    mesh: THREE.Mesh | null;
    uniforms: ShaderUniforms | null;
    animationId: number | null;
    clock: THREE.Clock | null;
    cleanupListeners: (() => void) | null;
  }>({
    camera: null,
    scene: null,
    renderer: null,
    geometry: null,
    material: null,
    mesh: null,
    uniforms: null,
    animationId: null,
    clock: null,
    cleanupListeners: null,
  })

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    // 1. Verify WebGL availability
    const testCanvas = document.createElement("canvas")
    const gl = testCanvas.getContext("webgl") || testCanvas.getContext("experimental-webgl")
    if (!gl) {
      setWebGLError(true)
      return
    }

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: false,
        powerPreference: "low-power",
      })
    } catch {
      setWebGLError(true)
      return
    }

    // 2. Cap DPR to maximum 2.0 to prevent thermal throttling on high-DPI/Retina screens
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    renderer.setPixelRatio(dpr)
    renderer.setClearColor(0x000000, 1)
    container.innerHTML = ""
    container.appendChild(renderer.domElement)

    const camera = new THREE.Camera()
    camera.position.z = 1
    const scene = new THREE.Scene()
    const geometry = new THREE.PlaneGeometry(2, 2)

    const uniforms: ShaderUniforms = {
      time: { value: 1.0 },
      resolution: { value: new THREE.Vector2() },
    }

    const vertexShader = `
      void main() {
        gl_Position = vec4( position, 1.0 );
      }
    `

    // Guard against division by zero using max(..., 0.0008)
    const fragmentShader = `
      #define TWO_PI 6.2831853072
      #define PI 3.14159265359
      precision highp float;
      uniform vec2 resolution;
      uniform float time;
      float random (in float x) { return fract(sin(x)*1e4); }
      float random (vec2 st) { return fract(sin(dot(st.xy, vec2(12.9898,78.233)))* 43758.5453123); }
      void main(void) {
        vec2 uv = (gl_FragCoord.xy * 2.0 - resolution.xy) / min(resolution.x, resolution.y);
        vec2 fMosaicScal = vec2(4.0, 2.0);
        vec2 vScreenSize = vec2(256.0, 256.0);
        uv.x = floor(uv.x * vScreenSize.x / fMosaicScal.x) / (vScreenSize.x / fMosaicScal.x);
        uv.y = floor(uv.y * vScreenSize.y / fMosaicScal.y) / (vScreenSize.y / fMosaicScal.y);       
        float t = time*0.06+random(uv.x)*0.4;
        float lineWidth = 0.0015;
        vec3 color = vec3(0.0);
        for(int j = 0; j < 3; j++){
          for(int i=0; i < 5; i++){
            float denom = abs(fract(t - 0.01*float(j)+float(i)*0.01)*1.0 - length(uv));
            color[j] += lineWidth*float(i*i) / max(denom, 0.0008);        
          }
        }
        gl_FragColor = vec4(color[2],color[1],color[0],1.0);
      }
    `

    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader,
      fragmentShader,
      depthWrite: false,
      depthTest: false,
    })

    const mesh = new THREE.Mesh(geometry, material)
    scene.add(mesh)

    const clock = new THREE.Clock()

    sceneRef.current = {
      camera,
      scene,
      renderer,
      geometry,
      material,
      mesh,
      uniforms,
      animationId: null,
      clock,
      cleanupListeners: null,
    }

    const onWindowResize = () => {
      if (!renderer || !container) return
      const rect = container.getBoundingClientRect()
      renderer.setSize(rect.width, rect.height)
      uniforms.resolution.value.x = renderer.domElement.width
      uniforms.resolution.value.y = renderer.domElement.height
    }

    onWindowResize()
    window.addEventListener("resize", onWindowResize, false)

    const handleContextLost = (e: Event) => {
      e.preventDefault()
      if (sceneRef.current.animationId) {
        cancelAnimationFrame(sceneRef.current.animationId)
      }
    }
    const canvas = renderer.domElement
    canvas.addEventListener("webglcontextlost", handleContextLost, false)

    sceneRef.current.cleanupListeners = () => {
      window.removeEventListener("resize", onWindowResize)
      canvas.removeEventListener("webglcontextlost", handleContextLost)
    }

    // Delta-time based animation loop: consistent speed on 60Hz, 120Hz, or 144Hz displays
    const animate = () => {
      sceneRef.current.animationId = requestAnimationFrame(animate)
      const delta = clock.getDelta()
      uniforms.time.value += delta * 1.5
      renderer.render(scene, camera)
    }

    animate()

    return () => {
      if (sceneRef.current.animationId) {
        cancelAnimationFrame(sceneRef.current.animationId)
      }
      if (sceneRef.current.cleanupListeners) {
        sceneRef.current.cleanupListeners()
      }
      if (mesh) {
        scene.remove(mesh)
      }
      geometry.dispose()
      material.dispose()
      if (canvas && canvas.parentNode) {
        canvas.parentNode.removeChild(canvas)
      }
      renderer.dispose()
      renderer.forceContextLoss()

      sceneRef.current = {
        camera: null,
        scene: null,
        renderer: null,
        geometry: null,
        material: null,
        mesh: null,
        uniforms: null,
        animationId: null,
        clock: null,
        cleanupListeners: null,
      }
    }
  }, [])

  if (webGLError) {
    return (
      <div
        className={`${embedded ? "absolute inset-0" : "fixed inset-0"} bg-gradient-to-b from-background via-card/20 to-background ${className}`}
        style={{ zIndex: -1 }}
      />
    )
  }

  return (
    <div
      ref={containerRef}
      className={`${embedded ? "absolute inset-0" : "fixed inset-0"} w-full h-full pointer-events-none ${className}`}
      style={{ zIndex: -1 }}
    />
  )
}
