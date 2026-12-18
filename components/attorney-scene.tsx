'use client'

import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber'
import * as THREE from 'three'

const ASPECT = 1152 / 864

const vertexShader = /* glsl */ `
  uniform sampler2D depthMap;
  uniform float relief;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec3 point = position;
    point.z += (texture2D(depthMap, uv).r - 0.55) * relief;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(point, 1.0);
  }
`

// The photo keeps its own light. A soft highlight moves across the relief as the portrait turns.
const fragmentShader = /* glsl */ `
  uniform sampler2D photo;
  uniform sampler2D depthMap;
  uniform vec2 light;
  varying vec2 vUv;
  void main() {
    vec4 color = texture2D(photo, vUv);
    if (color.a < 0.01) discard;
    vec2 e = vec2(2.5 / 432.0, 2.5 / 576.0);
    float dx = texture2D(depthMap, vUv + vec2(e.x, 0.0)).r - texture2D(depthMap, vUv - vec2(e.x, 0.0)).r;
    float dy = texture2D(depthMap, vUv + vec2(0.0, e.y)).r - texture2D(depthMap, vUv - vec2(0.0, e.y)).r;
    vec3 normal = normalize(vec3(-dx * 9.0, -dy * 9.0, 1.0));
    vec3 direction = normalize(vec3(light, 1.1));
    float shade = dot(normal, direction) - direction.z;
    gl_FragColor = vec4(color.rgb * (1.0 + clamp(shade, -0.35, 0.35) * 0.55), color.a);
    #include <colorspace_fragment>
  }
`

type Pointer = { x: number; y: number }

function Portrait({ pointer, animate, figureScale, onReady }: { pointer: React.RefObject<Pointer>; animate: boolean; figureScale: number; onReady: () => void }) {
  const mesh = useRef<THREE.Mesh>(null)
  const viewport = useThree((state) => state.viewport)
  const [photo, depthMap] = useLoader(THREE.TextureLoader, ['/ethan-3d/figure.webp', '/ethan-3d/depth.png'])
  const material = useMemo(() => {
    photo.colorSpace = THREE.SRGBColorSpace
    photo.anisotropy = 8
    return new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      transparent: true,
      uniforms: { photo: { value: photo }, depthMap: { value: depthMap }, relief: { value: 0.34 }, light: { value: new THREE.Vector2(0, 0.3) } },
    })
  }, [photo, depthMap])

  useEffect(() => { onReady(); return () => material.dispose() }, [material, onReady])

  useFrame(({ clock }, delta) => {
    if (!mesh.current) return
    const time = clock.elapsedTime
    const sway = animate ? Math.sin(time * 0.7) * 0.09 : 0
    const nod = animate ? Math.sin(time * 0.53 + 1) * 0.018 : 0
    const ease = 1 - Math.exp(-delta * 5)
    const turnTo = pointer.current.x * 0.24 + sway
    const nodTo = pointer.current.y * 0.07 + nod
    mesh.current.rotation.y += (turnTo - mesh.current.rotation.y) * ease
    mesh.current.rotation.x += (nodTo - mesh.current.rotation.x) * ease
    material.uniforms.light.value.set(mesh.current.rotation.y * -4, 0.3 + mesh.current.rotation.x * 3)
  })

  const width = viewport.width * figureScale
  const height = width * ASPECT
  return (
    <mesh ref={mesh} material={material} scale={[width, width, width]} position={[0, -viewport.height / 2 + height / 2 - width * 0.03, 0]}>
      <planeGeometry args={[1, ASPECT, 162, 216]} />
    </mesh>
  )
}

export default function AttorneyScene({ pointer, active, animate, figureScale, onReady }: { pointer: React.RefObject<Pointer>; active: boolean; animate: boolean; figureScale: number; onReady: () => void }) {
  return (
    <Canvas flat dpr={[1, 2]} frameloop={active ? 'always' : 'never'} camera={{ position: [0, 0, 5], fov: 24 }} gl={{ alpha: true, antialias: true }} aria-hidden="true">
      <Portrait pointer={pointer} animate={animate} figureScale={figureScale} onReady={onReady} />
    </Canvas>
  )
}
