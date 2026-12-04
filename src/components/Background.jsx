import { useEffect, useRef } from 'react'

// Interactive particle network: nodes drift, link up when close, and flee/glow around the cursor.
export default function Background() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w, h, dpr, nodes = [], raf
    const mouse = { x: -9999, y: -9999 }

    const init = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      canvas.style.width = w + 'px'
      canvas.style.height = h + 'px'
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.min(110, Math.floor((w * h) / 14000))
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.6 + 0.6,
      }))
    }

    const LINK = 130
    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i]
        if (!reduce) {
          const dx = a.x - mouse.x, dy = a.y - mouse.y
          const d2 = dx * dx + dy * dy
          if (d2 < 150 * 150) {
            const d = Math.sqrt(d2) || 1
            const f = (150 - d) / 150
            a.x += (dx / d) * f * 2.2
            a.y += (dy / d) * f * 2.2
          }
          a.x += a.vx
          a.y += a.vy
          if (a.x < 0 || a.x > w) a.vx *= -1
          if (a.y < 0 || a.y > h) a.vy *= -1
        }
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j]
          const dx = a.x - b.x, dy = a.y - b.y
          const d = Math.sqrt(dx * dx + dy * dy)
          if (d < LINK) {
            ctx.strokeStyle = `rgba(59,130,246,${(1 - d / LINK) * 0.35})`
            ctx.lineWidth = 0.8
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }
        const md = Math.hypot(a.x - mouse.x, a.y - mouse.y)
        const near = md < 200
        ctx.fillStyle = near ? 'rgba(34,211,238,0.95)' : 'rgba(147,197,253,0.7)'
        ctx.beginPath()
        ctx.arc(a.x, a.y, near ? a.r + 1 : a.r, 0, Math.PI * 2)
        ctx.fill()
      }
      // glow following the cursor
      if (mouse.x > 0) {
        const g = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 260)
        g.addColorStop(0, 'rgba(59,130,246,0.14)')
        g.addColorStop(1, 'rgba(59,130,246,0)')
        ctx.fillStyle = g
        ctx.fillRect(mouse.x - 260, mouse.y - 260, 520, 520)
      }
      raf = requestAnimationFrame(draw)
    }

    const move = (e) => { mouse.x = e.clientX; mouse.y = e.clientY }
    const leave = () => { mouse.x = mouse.y = -9999 }
    init()
    draw()
    window.addEventListener('resize', init)
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerleave', leave)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', init)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerleave', leave)
    }
  }, [])

  return (
    <>
      <div className="aurora" aria-hidden="true">
        <span className="blob b1" /><span className="blob b2" /><span className="blob b3" />
      </div>
      <canvas ref={ref} className="net" aria-hidden="true" />
    </>
  )
}
