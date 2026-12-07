'use client';

import * as THREE from 'three';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, extend, useThree, useFrame } from '@react-three/fiber';
import { useGLTF, useTexture, Environment, Lightformer } from '@react-three/drei';
import { BallCollider, CuboidCollider, Physics, RigidBody, useRopeJoint, useSphericalJoint } from '@react-three/rapier';
import { MeshLineGeometry, MeshLineMaterial } from 'meshline';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Nav from './Nav';

// Extend Canvas with MeshLineGeometry and MeshLineMaterial
extend({ MeshLineGeometry, MeshLineMaterial });

useGLTF.preload('/you.glb');
useTexture.preload('/band2.jpg');

// Black at the start of the headline, then Sky blue, then light sky blue at the end.
const letterColor = (n) => {
  const t = n / 12
  return t < 0.5
    ? `color-mix(in srgb, var(--fg) ${100 - t * 200}%, var(--accent) ${t * 200}%)`
    : `color-mix(in srgb, var(--accent) ${100 - (t - 0.5) * 200}%, var(--accent2) ${(t - 0.5) * 200}%)`
}

// Number rain on the front of the card. The back of the card keeps its original image.
const RAIN_SIZE = 1024
const RAIN_FRONT = { x: 6, y: 6, w: 500, h: 764 }
const CELL = 24

function makeRain(baseMap) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = RAIN_SIZE
  const ctx = canvas.getContext('2d')
  ctx.fillStyle = '#000'
  ctx.fillRect(0, 0, RAIN_SIZE, RAIN_SIZE)
  if (baseMap && baseMap.image) ctx.drawImage(baseMap.image, 0, 0, RAIN_SIZE, RAIN_SIZE)
  const { x, y, w, h } = RAIN_FRONT
  ctx.fillStyle = '#000'
  ctx.fillRect(0, 0, x + w + 6, y + h + 6)
  const cols = Math.floor(w / CELL)
  const rows = Math.floor(h / CELL)
  const drops = Array.from({ length: cols }, () => ({ row: -Math.random() * rows * 0.6, speed: 0.5 + Math.random() * 0.9, last: '0' }))
  const texture = new THREE.CanvasTexture(canvas)
  texture.flipY = false
  texture.colorSpace = baseMap ? baseMap.colorSpace : THREE.SRGBColorSpace
  texture.anisotropy = 16
  return { canvas, ctx, drops, cols, rows, texture, acc: 0 }
}

function stepRain(r, delta) {
  r.acc += delta
  if (r.acc < 1 / 24) return
  r.acc = 0
  const { ctx } = r
  const { x, y, w, h } = RAIN_FRONT
  const colour = document.documentElement.classList.contains('color')
  const trail = colour ? '#2f8cff' : '#bdbdbd'
  ctx.save()
  ctx.beginPath()
  ctx.rect(x, y, w, h)
  ctx.clip()
  ctx.fillStyle = 'rgba(0,0,0,0.09)'
  ctx.fillRect(x, y, w, h)
  ctx.font = `bold ${CELL - 4}px monospace`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'top'
  r.drops.forEach((d, i) => {
    const px = x + i * CELL + CELL / 2
    const prev = Math.floor(d.row)
    if (prev >= 0 && prev < r.rows) {
      ctx.fillStyle = trail
      ctx.fillText(d.last, px, y + prev * CELL)
    }
    d.row += d.speed
    const row = Math.floor(d.row)
    if (row >= 0 && row < r.rows) {
      d.last = String(Math.floor(Math.random() * 10))
      ctx.fillStyle = '#ffffff'
      ctx.fillText(d.last, px, y + row * CELL)
    }
    if (d.row > r.rows + Math.random() * 8) {
      d.row = -Math.random() * 4
      d.speed = 0.5 + Math.random() * 0.9
    }
  })
  ctx.restore()
  r.texture.needsUpdate = true
}

// One headline letter. It flickers through raw code characters, then settles on the real letter.
const CODE = '{}[]()<>/\\;:=+-*&|!?#$%0123456789'
function CodeLetter({ char, delay }) {
  const [shown, setShown] = useState(char)
  useEffect(() => {
    if (char === ' ' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const start = performance.now() + delay * 1000
    const end = start + 900
    const id = setInterval(() => {
      const now = performance.now()
      if (now < start) return setShown(CODE[Math.floor(Math.random() * CODE.length)])
      if (now >= end) {
        setShown(char)
        clearInterval(id)
        return
      }
      setShown(CODE[Math.floor(Math.random() * CODE.length)])
    }, 50)
    return () => clearInterval(id)
  }, [char, delay])
  return shown
}

const Hero = () => {
  return (
    <header className="relative flex min-h-[100svh] flex-col overflow-hidden">
      <div aria-hidden className="absolute right-0 top-0 h-[60svh] w-full bg-[radial-gradient(closest-side,var(--glow),transparent)] lg:h-full lg:w-1/2" />
      <Nav />

      {/* The ID card: drag it around */}
      <div className="h-[52svh] w-full lg:absolute lg:bottom-0 lg:right-0 lg:top-20 lg:h-auto lg:w-1/2">
        <Canvas camera={{ position: [0, 0, 13], fov: 25 }} style={{ touchAction: 'pan-y' }}>
          <ambientLight intensity={Math.PI} />
          <Physics interpolate gravity={[0, -40, 0]} timeStep={1 / 60}>
            <Band />
          </Physics>
          <Environment blur={0.75}>
            <Lightformer intensity={2} color="white" position={[0, -1, 5]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
            <Lightformer intensity={3} color="white" position={[-1, -1, 1]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
            <Lightformer intensity={3} color="white" position={[1, 1, 1]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
            <Lightformer intensity={10} color="white" position={[-10, 0, 14]} rotation={[0, Math.PI / 2, Math.PI / 3]} scale={[100, 10, 1]} />
          </Environment>
        </Canvas>
      </div>

      <div className="pointer-events-none relative mx-auto flex w-full max-w-6xl flex-1 flex-col justify-end px-5 pb-10 sm:px-8 lg:pb-16">
        <div className="lg:w-1/2">
          <h1 aria-label="Future is here" className="no-grad font-mono text-[clamp(2.5rem,8.2vw,6.25rem)] font-bold leading-[0.95] tracking-tight">
            <span aria-hidden className="block text-[0.32em] font-medium leading-[1.6] tracking-normal text-[var(--accent)]">
              {'<h1>'}
            </span>
            {['Future', 'is here'].map((word, w) => (
              <span key={word} aria-hidden className="block overflow-hidden pb-[0.1em] pl-[0.6ch]">
                {[...word].map((letter, i) => (
                  <motion.span
                    key={i}
                    className="inline-block whitespace-pre"
                    style={{ color: letterColor(w === 0 ? i : 6 + i) }}
                    initial={{ y: '110%' }}
                    animate={{ y: 0 }}
                    transition={{ delay: 0.2 + w * 0.25 + i * 0.05, duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
                  >
                    <CodeLetter char={letter} delay={0.2 + w * 0.25 + i * 0.05} />
                  </motion.span>
                ))}
              </span>
            ))}
            <span aria-hidden className="block text-[0.32em] font-medium leading-[1.6] tracking-normal text-[var(--accent)]">
              {'</h1>'}
            </span>
          </h1>
          <p className="mt-4 max-w-lg text-base leading-relaxed sm:text-lg">
            I&apos;m a creative designer and frontend developer passionate about transforming ideas into beautiful, modern, and user-friendly digital experiences. I design and build websites and applications that combine clean aesthetics, functionality, and seamless user experiences.
          </p>
          <Link href="/contact" className="pointer-events-auto mt-7 inline-block rounded-full bg-[var(--fg)] px-6 py-3 font-medium text-[var(--bg)] transition-transform hover:scale-105">
            Your idea is here
          </Link>
        </div>
      </div>
    </header>
  );
};

function Band({ maxSpeed = 50, minSpeed = 10 }) {
  const band = useRef(), fixed = useRef(), j1 = useRef(), j2 = useRef(), j3 = useRef(), card = useRef() // prettier-ignore
  const vec = new THREE.Vector3(), ang = new THREE.Vector3(), rot = new THREE.Vector3(), dir = new THREE.Vector3() // prettier-ignore
  const segmentProps = { type: 'dynamic', canSleep: true, colliders: false, angularDamping: 2, linearDamping: 2 }
  const { nodes, materials } = useGLTF('/you.glb')
  const texture = useTexture('/band2.jpg')
  const rain = useMemo(() => makeRain(materials.base.map), [materials])
  const { width, height } = useThree((state) => state.size)
  const [curve] = useState(() => new THREE.CatmullRomCurve3([new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()]))
  const [dragged, drag] = useState(false)
  const [hovered, hover] = useState(false)

  useRopeJoint(fixed, j1, [[0, 0, 0], [0, 0, 0], 1]) // prettier-ignore
  useRopeJoint(j1, j2, [[0, 0, 0], [0, 0, 0], 1]) // prettier-ignore
  useRopeJoint(j2, j3, [[0, 0, 0], [0, 0, 0], 1]) // prettier-ignore
  useSphericalJoint(j3, card, [[0, 0, 0], [0, 1.45, 0]]) // prettier-ignore

  useEffect(() => {
    if (hovered) {
      document.body.style.cursor = dragged ? 'grabbing' : 'grab'
      return () => void (document.body.style.cursor = 'auto')
    }
  }, [hovered, dragged])

  useFrame((state, delta) => {
    stepRain(rain, delta)
    if (dragged) {
      vec.set(state.pointer.x, state.pointer.y, 0.5).unproject(state.camera)
      dir.copy(vec).sub(state.camera.position).normalize()
      vec.add(dir.multiplyScalar(state.camera.position.length()))
        ;[card, j1, j2, j3, fixed].forEach((ref) => ref.current?.wakeUp())
      card.current?.setNextKinematicTranslation({ x: vec.x - dragged.x, y: vec.y - dragged.y, z: vec.z - dragged.z })
    }
    if (fixed.current) {
      // Fix most of the jitter when over pulling the card
      ;[j1, j2].forEach((ref) => {
        if (!ref.current.lerped) ref.current.lerped = new THREE.Vector3().copy(ref.current.translation())
        const clampedDistance = Math.max(0.1, Math.min(1, ref.current.lerped.distanceTo(ref.current.translation())))
        ref.current.lerped.lerp(ref.current.translation(), delta * (minSpeed + clampedDistance * (maxSpeed - minSpeed)))
      })
      // Calculate catmul curve
      curve.points[0].copy(j3.current.translation())
      curve.points[1].copy(j2.current.lerped)
      curve.points[2].copy(j1.current.lerped)
      curve.points[3].copy(fixed.current.translation())
      band.current.geometry.setPoints(curve.getPoints(32))
      // Tilt it back towards the screen
      ang.copy(card.current.angvel())
      rot.copy(card.current.rotation())
      card.current.setAngvel({ x: ang.x, y: ang.y - rot.y * 0.25, z: ang.z })
    }
  })

  curve.curveType = 'chordal'
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping

  return (
    <>
      <group position={[0, 4, 0]}>
        <RigidBody ref={fixed} {...segmentProps} type="fixed" />
        <RigidBody position={[0.5, 0, 0]} ref={j1} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody position={[1, 0, 0]} ref={j2} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody position={[1.5, 0, 0]} ref={j3} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody position={[2, 0, 0]} ref={card} {...segmentProps} type={dragged ? 'kinematicPosition' : 'dynamic'}>
          <CuboidCollider args={[0.8, 1.125, 0.01]} />
          <group
            scale={2.25}
            position={[0, -1.2, -0.05]}
            onPointerOver={() => hover(true)}
            onPointerOut={() => hover(false)}
            onPointerUp={(e) => (e.target.releasePointerCapture(e.pointerId), drag(false))}
            onPointerDown={(e) => (e.target.setPointerCapture(e.pointerId), drag(new THREE.Vector3().copy(e.point).sub(vec.copy(card.current.translation()))))}>
            <mesh geometry={nodes.card.geometry}>
              <meshPhysicalMaterial map={rain.texture} clearcoat={1} clearcoatRoughness={0.15} roughness={0.3} metalness={0.5} />
            </mesh>
            <mesh geometry={nodes.clip.geometry} material={materials.metal} material-roughness={0.3} />
            <mesh geometry={nodes.clamp.geometry} material={materials.metal} />
          </group>
        </RigidBody>
      </group>
      <mesh ref={band} frustumCulled={false}>
        <meshLineGeometry />
        <meshLineMaterial color="white" depthTest={false} resolution={[width, height]} useMap map={texture} repeat={[-3, 1]} lineWidth={1} />
      </mesh>
    </>
  )
}

export default Hero;
