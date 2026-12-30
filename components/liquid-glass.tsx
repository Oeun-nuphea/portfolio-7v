"use client"

import {
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type ElementType,
  type ReactNode,
} from "react"

/**
 * iOS-style Liquid Glass surface.
 *
 * Chromium: real lens refraction. A displacement map is generated for the element's exact
 * size and corner radius, so the backdrop bends inward along a curved bezel at the edges
 * (with slight RGB split), while the centre stays clear, like Apple's Liquid Glass.
 * Safari / iOS / Firefox: backdrop-filter cannot take SVG filters there, so it falls back to
 * the frosted `liquid-glass` CSS look (rim + sheen + blur).
 */
type LiquidGlassProps = {
  as?: ElementType
  className?: string
  style?: CSSProperties
  children?: ReactNode
  /** Width of the curved edge in px. */
  bezel?: number
  /** How far the edge bends the backdrop, in px. */
  refraction?: number
  /** Extra RGB split at the edge (0 = none). */
  dispersion?: number
  /** Frost behind the glass in px. Keep small for buttons, larger for text-heavy panels. */
  blur?: number
  /** Background fill. Also used by the Safari/Firefox fallback when given. */
  tint?: string
  /**
   * Bend the backdrop with the SVG lens. Costly: the filter is re-run on every scroll frame,
   * so keep it to a few small elements (buttons) and turn it off for large panels.
   */
  refract?: boolean
  [key: string]: unknown
}

const CLEAR_TINT =
  "linear-gradient(180deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.04) 55%, rgba(255,255,255,0.12) 100%)"

/** Settings for text-heavy cards: frosted, no live refraction (too costly on big areas while scrolling). */
export const panelGlass = {
  refract: false,
  bezel: 22,
  refraction: 44,
  blur: 10,
  tint: "linear-gradient(180deg, rgba(255,255,255,0.62) 0%, rgba(255,255,255,0.46) 50%, rgba(255,255,255,0.56) 100%)",
}

function sdRoundRect(x: number, y: number, bx: number, by: number, r: number) {
  const qx = Math.abs(x) - bx
  const qy = Math.abs(y) - by
  return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r
}

function buildDisplacementMap(w: number, h: number, radius: number, bezel: number) {
  const canvas = document.createElement("canvas")
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext("2d")
  if (!ctx) return ""
  const img = ctx.createImageData(w, h)
  const r = Math.min(radius, w / 2, h / 2)
  const bx = w / 2 - r
  const by = h / 2 - r
  const edge = Math.max(1, Math.min(bezel, w / 2, h / 2))

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const px = x + 0.5 - w / 2
      const py = y + 0.5 - h / 2
      const d = -sdRoundRect(px, py, bx, by, r)
      let dx = 0
      let dy = 0
      if (d > 0 && d < edge) {
        const gx = sdRoundRect(px + 0.5, py, bx, by, r) - sdRoundRect(px - 0.5, py, bx, by, r)
        const gy = sdRoundRect(px, py + 0.5, bx, by, r) - sdRoundRect(px, py - 0.5, bx, by, r)
        const len = Math.hypot(gx, gy) || 1
        // Convex squircle bezel: bending is strongest right at the rim and eases to zero inside.
        const t = 1 - d / edge
        const m = Math.pow(t, 2.2)
        dx = (-gx / len) * m
        dy = (-gy / len) * m
      }
      const i = (y * w + x) * 4
      img.data[i] = 128 + dx * 127
      img.data[i + 1] = 128 + dy * 127
      img.data[i + 2] = 128
      img.data[i + 3] = 255
    }
  }
  ctx.putImageData(img, 0, 0)
  return canvas.toDataURL()
}

function supportsSvgBackdrop() {
  if (typeof navigator === "undefined") return false
  const ua = navigator.userAgent
  // Every iOS browser is WebKit (CriOS/FxiOS don't contain "Chrome/"); Firefox ignores it too.
  return /Chrome\/|Chromium\/|Edg\//.test(ua) && !/Firefox\//.test(ua)
}

export default function LiquidGlass({
  as: Tag = "div",
  className = "",
  style,
  children,
  bezel = 14,
  refraction = 34,
  dispersion = 0.08,
  blur = 0.5,
  tint,
  refract = true,
  ...rest
}: LiquidGlassProps) {
  const ref = useRef<HTMLElement>(null)
  const filterId = `lg-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`
  const [lens, setLens] = useState<{ w: number; h: number; map: string } | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || !refract || !supportsSvgBackdrop()) return

    let last = ""
    const update = () => {
      const w = Math.round(el.offsetWidth)
      const h = Math.round(el.offsetHeight)
      if (!w || !h) return
      const radius = parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0
      const key = `${w}x${h}x${Math.min(radius, h / 2)}`
      if (key === last) return
      last = key
      setLens({ w, h, map: buildDisplacementMap(w, h, radius, bezel) })
    }

    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [bezel, refract])

  const refracting = lens !== null
  const s = refraction
  const channels = [
    { key: "r", scale: s, matrix: "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" },
    { key: "g", scale: s * (1 - dispersion), matrix: "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" },
    { key: "b", scale: s * (1 - dispersion * 2), matrix: "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" },
  ]

  return (
    <Tag
      ref={ref}
      className={`liquid-glass ${className}`}
      style={
        refracting
          ? {
              ...style,
              backdropFilter: `blur(${blur}px) url(#${filterId}) saturate(165%) brightness(1.06)`,
              background: tint ?? CLEAR_TINT,
            }
          : tint
            ? { ...style, background: tint }
            : style
      }
      {...rest}
    >
      {refracting && (
        <svg aria-hidden="true" width="0" height="0" style={{ position: "absolute", width: 0, height: 0 }}>
          <filter
            id={filterId}
            x="0"
            y="0"
            width={lens.w}
            height={lens.h}
            filterUnits="userSpaceOnUse"
            colorInterpolationFilters="sRGB"
          >
            <feImage
              href={lens.map}
              x="0"
              y="0"
              width={lens.w}
              height={lens.h}
              preserveAspectRatio="none"
              result="map"
            />
            {channels.map((c) => (
              <feDisplacementMap
                key={`d${c.key}`}
                in="SourceGraphic"
                in2="map"
                scale={c.scale}
                xChannelSelector="R"
                yChannelSelector="G"
                result={`d${c.key}`}
              />
            ))}
            {channels.map((c) => (
              <feColorMatrix key={`c${c.key}`} in={`d${c.key}`} type="matrix" values={c.matrix} result={c.key} />
            ))}
            <feBlend in="r" in2="g" mode="screen" result="rg" />
            <feBlend in="rg" in2="b" mode="screen" />
          </filter>
        </svg>
      )}
      {children}
    </Tag>
  )
}
