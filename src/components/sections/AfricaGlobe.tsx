import { useEffect, useRef, useState } from 'react'
import createGlobe from 'cobe'
import { useReducedMotion } from 'framer-motion'
import { AFRICA_REGIONS } from '@/data/homepage'
import type { AfricaRegionId } from '@/types'

interface AfricaGlobeProps {
  activeRegionId: AfricaRegionId
  onSelectRegion: (id: AfricaRegionId) => void
}

interface ProjectedRegion {
  id: AfricaRegionId
  name: string
  unionCount: number
  x: number
  y: number
  visible: boolean
}

const ACCRA_HQ: [number, number] = [5.6037, -0.187]
const AASU_RED_RGB: [number, number, number] = [0.8, 0.21, 0.19]
const SPHERE_RADIUS = 0.8

// Convert geographic [lat, lng] in degrees to cobe's [phi, theta] radians
function latLngToAngles(lat: number, lng: number): [number, number] {
  return [
    Math.PI - ((lng * Math.PI) / 180 - Math.PI / 2),
    (lat * Math.PI) / 180,
  ]
}

// Match cobe's exact unit-sphere conversion
function latLngToUnit3D([lat, lng]: [number, number]): [number, number, number] {
  const r = (lat * Math.PI) / 180
  const a = (lng * Math.PI) / 180 - Math.PI
  const cosR = Math.cos(r)
  return [-cosR * Math.cos(a), Math.sin(r), cosR * Math.sin(a)]
}

// Match cobe's exact 3D -> 2D screen projection (normalized [0..1])
function projectPoint(
  vec: [number, number, number],
  phi: number,
  theta: number,
): { x: number; y: number; visible: boolean } {
  const cosT = Math.cos(theta)
  const sinT = Math.sin(theta)
  const cosP = Math.cos(phi)
  const sinP = Math.sin(phi)

  const c = cosP * vec[0] + sinP * vec[2]
  const s = sinP * sinT * vec[0] + cosT * vec[1] - cosP * sinT * vec[2]
  const z = -sinP * cosT * vec[0] + sinT * vec[1] + cosP * cosT * vec[2]

  return {
    x: (c + 1) / 2,
    y: (-s + 1) / 2,
    visible: z >= 0 || c * c + s * s >= SPHERE_RADIUS * SPHERE_RADIUS,
  }
}

// Spherical interpolation along great circle with gentle altitude lift
function sampleArc3D(
  from: [number, number],
  to: [number, number],
  arcHeight: number,
  steps = 36,
): [number, number, number][] {
  const a = latLngToUnit3D(from)
  const b = latLngToUnit3D(to)
  const dot = Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]))
  const omega = Math.acos(dot)
  const sinOmega = Math.sin(omega)
  const points: [number, number, number][] = []

  for (let i = 0; i <= steps; i++) {
    const t = i / steps
    let vx: number
    let vy: number
    let vz: number

    if (sinOmega < 0.001) {
      vx = a[0] + (b[0] - a[0]) * t
      vy = a[1] + (b[1] - a[1]) * t
      vz = a[2] + (b[2] - a[2]) * t
    } else {
      const s0 = Math.sin((1 - t) * omega) / sinOmega
      const s1 = Math.sin(t * omega) / sinOmega
      vx = s0 * a[0] + s1 * b[0]
      vy = s0 * a[1] + s1 * b[1]
      vz = s0 * a[2] + s1 * b[2]
    }

    const r = SPHERE_RADIUS + arcHeight * Math.sin(Math.PI * t)
    points.push([vx * r, vy * r, vz * r])
  }

  return points
}

const REGION_NODES = AFRICA_REGIONS.map((region) => {
  const u = latLngToUnit3D(region.coordinates)
  return {
    id: region.id,
    name: region.name,
    shortName: region.name.replace(' Africa', ''),
    unionCount: region.unions.length,
    surface: [
      u[0] * SPHERE_RADIUS,
      u[1] * SPHERE_RADIUS,
      u[2] * SPHERE_RADIUS,
    ] as [number, number, number],
  }
})

// Dotted routes flowing slowly from AASU Headquarters (Accra, Ghana) to each region
const REGIONAL_ARCS = AFRICA_REGIONS.filter(
  (region) => region.id !== 'west',
).map((region, idx) => ({
  regionId: region.id,
  points: sampleArc3D(
    ACCRA_HQ,
    region.coordinates,
    region.id === 'southern' || region.id === 'east' ? 0.2 : 0.16,
    36,
  ),
  phaseOffset: idx * 0.25,
}))

const HQ_UNIT = latLngToUnit3D(ACCRA_HQ)
const HQ_SURFACE: [number, number, number] = [
  HQ_UNIT[0] * SPHERE_RADIUS,
  HQ_UNIT[1] * SPHERE_RADIUS,
  HQ_UNIT[2] * SPHERE_RADIUS,
]

export default function AfricaGlobe({
  activeRegionId,
  onSelectRegion,
}: AfricaGlobeProps) {
  const prefersReducedMotion = useReducedMotion()
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const overlayRef = useRef<HTMLCanvasElement>(null)
  const [webglFailed, setWebglFailed] = useState(false)
  const [hoveredRegion, setHoveredRegion] = useState<ProjectedRegion | null>(
    null,
  )

  const activeRegion =
    AFRICA_REGIONS.find((r) => r.id === activeRegionId) ?? AFRICA_REGIONS[1]

  const focusRef = useRef<[number, number]>(
    latLngToAngles(activeRegion.coordinates[0], activeRegion.coordinates[1]),
  )
  const currentAnglesRef = useRef<[number, number]>([...focusRef.current])
  const pointerDownRef = useRef<{ x: number; y: number } | null>(null)
  const lastPointerXRef = useRef<number | null>(null)
  const didDragRef = useRef(false)
  const isVisibleRef = useRef(true)
  const projectedRegionsRef = useRef<ProjectedRegion[]>([])
  const hoveredIdRef = useRef<AfricaRegionId | null>(null)

  useEffect(() => {
    focusRef.current = latLngToAngles(
      activeRegion.coordinates[0],
      activeRegion.coordinates[1],
    )
    dragOffsetRef.current = 0
    activeIdRef.current = activeRegion.id
  }, [activeRegion])

  const dragOffsetRef = useRef(0)
  // Read by the draw loop, so picking a region doesn't rebuild the globe
  const activeIdRef = useRef<AfricaRegionId>(activeRegionId)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting
      },
      { threshold: 0.1 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const findHitRegion = (
    clientX: number,
    clientY: number,
    maxDistancePx = 46,
  ): ProjectedRegion | null => {
    const canvas = canvasRef.current
    if (!canvas) return null
    const rect = canvas.getBoundingClientRect()
    const px = clientX - rect.left
    const py = clientY - rect.top

    let closest: ProjectedRegion | null = null
    let bestDist = maxDistancePx

    for (const region of projectedRegionsRef.current) {
      if (!region.visible) continue
      const rx = region.x * rect.width
      const ry = region.y * rect.height
      const dist = Math.hypot(px - rx, py - ry)
      if (dist < bestDist) {
        bestDist = dist
        closest = region
      }
    }

    return closest
  }

  useEffect(() => {
    const canvas = canvasRef.current
    const overlay = overlayRef.current
    if (!canvas) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let width = canvas.offsetWidth || 360

    const syncOverlaySize = () => {
      if (!overlay) return
      const target = Math.round(width * dpr)
      if (overlay.width !== target || overlay.height !== target) {
        overlay.width = target
        overlay.height = target
      }
    }
    syncOverlaySize()

    const onResize = () => {
      if (canvasRef.current) {
        width = canvasRef.current.offsetWidth || 360
        syncOverlaySize()
      }
    }
    window.addEventListener('resize', onResize)

    let globe: ReturnType<typeof createGlobe> | null = null
    let frameId = 0
    const startTime = performance.now()
    let swayTime = 0

    const drawOverlay = (phi: number, theta: number, elapsedSec: number) => {
      const activeRegionId = activeIdRef.current
      if (!overlay) return
      const ctx = overlay.getContext('2d')
      if (!ctx) return

      const size = overlay.width
      ctx.clearRect(0, 0, size, size)

      // 1. Slow-moving dotted lines radiating from Accra, Ghana HQ to each African region
      for (const arc of REGIONAL_ARCS) {
        const isHighlighted =
          arc.regionId === activeRegionId ||
          arc.regionId === hoveredIdRef.current
        const projected = arc.points.map((pt) => projectPoint(pt, phi, theta))

        ctx.save()
        ctx.lineCap = 'round'
        ctx.lineJoin = 'round'
        ctx.lineWidth = (isHighlighted ? 2.0 : 1.35) * dpr
        ctx.strokeStyle = isHighlighted
          ? 'rgba(203, 54, 49, 0.92)'
          : 'rgba(203, 54, 49, 0.45)'

        const dashLen = 2.5 * dpr
        const gapLen = 6.0 * dpr
        ctx.setLineDash([dashLen, gapLen])
        // Slow, calm outward flow from Accra HQ -> target region
        ctx.lineDashOffset = prefersReducedMotion
          ? 0
          : -elapsedSec * (isHighlighted ? 11 : 6.5) * dpr

        ctx.beginPath()
        let drawing = false
        for (let i = 0; i < projected.length; i++) {
          const p = projected[i]
          if (p.visible) {
            const px = p.x * size
            const py = p.y * size
            if (!drawing) {
              ctx.moveTo(px, py)
              drawing = true
            } else {
              ctx.lineTo(px, py)
            }
          } else {
            drawing = false
          }
        }
        ctx.stroke()

        // Gentle traveling light pulse along the arc
        if (!prefersReducedMotion) {
          const speed = isHighlighted ? 0.16 : 0.1
          const progress = (elapsedSec * speed + arc.phaseOffset) % 1
          const idxFloat = progress * (projected.length - 1)
          const idx0 = Math.floor(idxFloat)
          const idx1 = Math.min(projected.length - 1, idx0 + 1)
          const frac = idxFloat - idx0
          const p0 = projected[idx0]
          const p1 = projected[idx1]

          if (p0.visible && p1.visible) {
            const px = (p0.x + (p1.x - p0.x) * frac) * size
            const py = (p0.y + (p1.y - p0.y) * frac) * size

            ctx.setLineDash([])
            ctx.beginPath()
            ctx.arc(px, py, (isHighlighted ? 2.8 : 2.0) * dpr, 0, Math.PI * 2)
            ctx.fillStyle = isHighlighted
              ? 'rgba(255, 255, 255, 0.92)'
              : 'rgba(203, 54, 49, 0.78)'
            ctx.fill()
          }
        }

        ctx.restore()
      }

      // 2. Interactive clickable region markers (5 regions)
      const nextProjected: ProjectedRegion[] = []
      for (const node of REGION_NODES) {
        const proj = projectPoint(node.surface, phi, theta)
        nextProjected.push({
          id: node.id,
          name: node.name,
          unionCount: node.unionCount,
          x: proj.x,
          y: proj.y,
          visible: proj.visible,
        })

        if (!proj.visible) continue

        const rx = proj.x * size
        const ry = proj.y * size
        const isActive = node.id === activeRegionId
        const isHovered = node.id === hoveredIdRef.current

        ctx.save()
        if (isActive || isHovered) {
          // Slow breathing ring around active/hovered region
          const pulse = prefersReducedMotion
            ? 0.45
            : (elapsedSec * 0.32) % 1
          const ringRadius = (7 + pulse * 11) * dpr
          ctx.beginPath()
          ctx.arc(rx, ry, ringRadius, 0, Math.PI * 2)
          ctx.strokeStyle = `rgba(203, 54, 49, ${(1 - pulse) * 0.7})`
          ctx.lineWidth = 1.4 * dpr
          ctx.stroke()
        }

        // Outer soft halo for clear click affordance
        ctx.beginPath()
        ctx.arc(rx, ry, (isActive || isHovered ? 7.5 : 5.5) * dpr, 0, Math.PI * 2)
        ctx.fillStyle =
          isActive || isHovered
            ? 'rgba(203, 54, 49, 0.28)'
            : 'rgba(203, 54, 49, 0.16)'
        ctx.fill()

        // Core region dot
        ctx.beginPath()
        ctx.arc(rx, ry, (isActive || isHovered ? 4.4 : 3.2) * dpr, 0, Math.PI * 2)
        ctx.fillStyle = '#cb3631'
        ctx.fill()
        if (isActive || isHovered) {
          ctx.lineWidth = 1.4 * dpr
          ctx.strokeStyle = '#ffffff'
          ctx.stroke()
        }
        ctx.restore()
      }
      projectedRegionsRef.current = nextProjected

      // 3. Subtle HQ core ring at Accra, Ghana (if distinct from active highlight)
      const hq = projectPoint(HQ_SURFACE, phi, theta)
      if (hq.visible && activeRegionId !== 'west') {
        const hx = hq.x * size
        const hy = hq.y * size
        ctx.save()
        ctx.beginPath()
        ctx.arc(hx, hy, 3.8 * dpr, 0, Math.PI * 2)
        ctx.fillStyle = '#cb3631'
        ctx.fill()
        ctx.lineWidth = 1.3 * dpr
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)'
        ctx.stroke()
        ctx.restore()
      }
    }

    try {
      globe = createGlobe(canvas, {
        devicePixelRatio: dpr,
        width: width * 2,
        height: width * 2,
        phi: currentAnglesRef.current[0],
        theta: currentAnglesRef.current[1],
        dark: 1,
        diffuse: 1.35,
        mapSamples: 16000,
        mapBrightness: 5.5,
        baseColor: [0.16, 0.18, 0.22],
        markerColor: AASU_RED_RGB,
        glowColor: [0.18, 0.19, 0.23],
        markers: [],
      })

      const animate = (now: number) => {
        if (isVisibleRef.current && globe) {
          const [targetPhi, targetTheta] = focusRef.current
          const [curPhi, curTheta] = currentAnglesRef.current

          // Slow side-to-side sway (not a full spin) so Africa always stays in view.
          // Holds still while hovered or dragged, and eases back after a drag.
          if (
            !prefersReducedMotion &&
            pointerDownRef.current === null &&
            hoveredIdRef.current === null
          ) {
            swayTime += 1 / 60
            dragOffsetRef.current *= 0.992
          }

          const desiredPhi =
            targetPhi + dragOffsetRef.current + Math.sin(swayTime * 0.35) * 0.22
          const nextPhi = prefersReducedMotion
            ? desiredPhi
            : curPhi + (desiredPhi - curPhi) * 0.065
          const nextTheta = prefersReducedMotion
            ? targetTheta
            : curTheta + (targetTheta - curTheta) * 0.065

          currentAnglesRef.current = [nextPhi, nextTheta]
          globe.update({
            phi: nextPhi,
            theta: nextTheta,
            width: width * 2,
            height: width * 2,
          })

          // The first frame's timestamp can predate startTime; negative time would index off the arc
          drawOverlay(nextPhi, nextTheta, Math.max(0, now - startTime) / 1000)
        }
        frameId = window.requestAnimationFrame(animate)
      }

      frameId = window.requestAnimationFrame(animate)
    } catch {
      setWebglFailed(true)
    }

    return () => {
      window.cancelAnimationFrame(frameId)
      window.removeEventListener('resize', onResize)
      globe?.destroy()
    }
  }, [prefersReducedMotion])

  if (webglFailed) {
    return (
      <div className="flex flex-col items-center justify-center rounded-3xl border border-white/10 bg-[#101114] p-8 text-center">
        <img
          src="/images/brand/africa-map.svg"
          alt="Map of Africa showing AASU regional presence"
          className="h-56 w-auto opacity-80"
        />
        <p className="mt-4 font-display text-sm font-semibold text-aasu-white">
          {activeRegion.name}
        </p>
        <p className="mt-1 text-xs text-[#B7BBC3]">{activeRegion.hubLabel}</p>
      </div>
    )
  }

  return (
    <div
      ref={containerRef}
      className="relative mx-auto flex w-full max-w-[400px] flex-col items-center"
    >
      <div className="relative aspect-square w-full">
        <canvas
          ref={canvasRef}
          aria-label={`Interactive 3D globe focused on ${activeRegion.name}. Click any region on Africa to view its member unions.`}
          onPointerDown={(e) => {
            pointerDownRef.current = { x: e.clientX, y: e.clientY }
            lastPointerXRef.current = e.clientX
            didDragRef.current = false
          }}
          onPointerUp={(e) => {
            if (!didDragRef.current) {
              const hit = findHitRegion(e.clientX, e.clientY, 48)
              if (hit) {
                onSelectRegion(hit.id)
              }
            }
            pointerDownRef.current = null
            lastPointerXRef.current = null
          }}
          onPointerLeave={() => {
            pointerDownRef.current = null
            lastPointerXRef.current = null
            hoveredIdRef.current = null
            setHoveredRegion(null)
          }}
          onPointerMove={(e) => {
            if (pointerDownRef.current !== null && lastPointerXRef.current !== null) {
              const totalMove = Math.hypot(
                e.clientX - pointerDownRef.current.x,
                e.clientY - pointerDownRef.current.y,
              )
              if (totalMove > 6) {
                didDragRef.current = true
              }
              const delta = e.clientX - lastPointerXRef.current
              lastPointerXRef.current = e.clientX
              dragOffsetRef.current += delta * 0.008
              return
            }

            const hit = findHitRegion(e.clientX, e.clientY, 44)
            const nextId = hit?.id ?? null
            if (hoveredIdRef.current !== nextId) {
              hoveredIdRef.current = nextId
              setHoveredRegion(hit)
            }
          }}
          className={`h-full w-full ${
            hoveredRegion
              ? 'cursor-pointer'
              : 'cursor-grab active:cursor-grabbing'
          }`}
          style={{ touchAction: 'pan-y' }}
        />

        <canvas
          ref={overlayRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
        />

        {/* Floating Region Hover Tooltip */}
        {hoveredRegion && (
          <div
            className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-full rounded-full border border-white/20 bg-[#101114]/95 px-3 py-1 text-[11px] whitespace-nowrap text-aasu-white shadow-lg backdrop-blur-xs"
            style={{
              left: `${hoveredRegion.x * 100}%`,
              top: `${Math.max(10, hoveredRegion.y * 100 - 4)}%`,
            }}
          >
            <span className="font-display font-semibold">
              {hoveredRegion.name}
            </span>
            <span className="mx-1.5 text-white/40">·</span>
            <span className="text-neutral-300">
              {hoveredRegion.unionCount} unions
            </span>
          </div>
        )}
      </div>

      {/* Accurate Geographic Focus Label & Interaction Hint */}
      <div className="mt-2 flex flex-wrap items-center justify-center gap-2 rounded-full border border-white/15 bg-[#101114]/85 px-4 py-1.5 text-xs text-neutral-200">
        <span className="h-2 w-2 rounded-full bg-aasu-red" aria-hidden="true" />
        <span className="font-display font-semibold text-aasu-white">
          {activeRegion.name}
        </span>
        <span className="text-neutral-400">·</span>
        <span className="text-[#B7BBC3]">{activeRegion.hubLabel}</span>
      </div>
      <p className="mt-2 text-center text-[11px] text-neutral-400">
        Click any region on the globe to explore its member unions · Drag to
        rotate
      </p>
    </div>
  )
}
