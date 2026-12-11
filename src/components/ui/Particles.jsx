import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'motion/react'

/** Lightweight 2D particle field — capped density, paused offscreen, no dependencies. */
export default function Particles({ count = 60, className = '' }) {
  const canvasRef = useRef(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d', { alpha: true })
    if (!ctx) return undefined

    let width = 0
    let height = 0
    let particles = []
    let raf = 0
    let running = true
    const pointer = { x: -9999, y: -9999 }

    const create = () => {
      const density = Math.min(count, Math.max(16, Math.round((width * height) / 24000)))
      particles = Array.from({ length: density }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.18,
        r: Math.random() * 1.25 + 0.4,
        a: Math.random() * 0.35 + 0.12,
        green: Math.random() > 0.42,
      }))
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = rect.width
      height = rect.height
      canvas.width = Math.max(1, Math.round(width * dpr))
      canvas.height = Math.max(1, Math.round(height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      create()
    }

    const render = (animate) => {
      ctx.clearRect(0, 0, width, height)
      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i]
        if (animate) {
          p.x += p.vx
          p.y += p.vy
          const dx = p.x - pointer.x
          const dy = p.y - pointer.y
          const dist = Math.hypot(dx, dy)
          if (dist < 130 && dist > 0) {
            p.x += (dx / dist) * 0.7
            p.y += (dy / dist) * 0.7
          }
          if (p.x < -10) p.x = width + 10
          if (p.x > width + 10) p.x = -10
          if (p.y < -10) p.y = height + 10
          if (p.y > height + 10) p.y = -10
        }
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = p.green ? `rgba(57,255,20,${p.a})` : `rgba(255,255,255,${p.a * 0.65})`
        ctx.fill()
      }

      // Faint local connections give the field depth without a busy grid.
      ctx.lineWidth = 0.5
      for (let i = 0; i < particles.length; i += 1) {
        for (let j = i + 1; j < particles.length; j += 1) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const d = Math.hypot(dx, dy)
          if (d < 105) {
            ctx.strokeStyle = `rgba(57,255,20,${(1 - d / 105) * 0.075})`
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.stroke()
          }
        }
      }
    }

    const loop = () => {
      render(true)
      if (running) raf = requestAnimationFrame(loop)
    }

    const onPointerMove = (event) => {
      const rect = canvas.getBoundingClientRect()
      pointer.x = event.clientX - rect.left
      pointer.y = event.clientY - rect.top
    }
    const onPointerLeave = () => {
      pointer.x = -9999
      pointer.y = -9999
    }
    const onVisibility = () => {
      if (document.hidden) {
        running = false
        cancelAnimationFrame(raf)
      } else if (!reduce) {
        running = true
        raf = requestAnimationFrame(loop)
      }
    }

    resize()
    if (reduce) render(false)
    else raf = requestAnimationFrame(loop)

    const observer = new ResizeObserver(() => {
      resize()
      if (reduce) render(false)
    })
    observer.observe(canvas)
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    canvas.addEventListener('pointerleave', onPointerLeave)
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      running = false
      cancelAnimationFrame(raf)
      observer.disconnect()
      window.removeEventListener('pointermove', onPointerMove)
      canvas.removeEventListener('pointerleave', onPointerLeave)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [count, reduce])

  return <canvas ref={canvasRef} className={`particles ${className}`} aria-hidden="true" />
}
