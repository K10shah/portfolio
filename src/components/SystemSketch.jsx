import React from 'react'

// A rough, hand-drawn control plane / data plane diagram for the hero.
// Shapes get a small seeded wobble so the lines look sketched but stay
// the same on every load.

function rng(seed) {
  let a = seed
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
const rand = rng(11)
const j = (amt = 1.5) => (rand() * 2 - 1) * amt
const f = (n) => n.toFixed(1)

function wobblyRect(x, y, w, h) {
  const p = [
    [x + j(), y + j()],
    [x + w + j(), y + j()],
    [x + w + j(), y + h + j()],
    [x + j(), y + h + j()],
  ]
  let d = `M${f(p[0][0])} ${f(p[0][1])} `
  p.forEach((a, i) => {
    const b = p[(i + 1) % 4]
    d += `Q${f((a[0] + b[0]) / 2 + j(1.1))} ${f((a[1] + b[1]) / 2 + j(1.1))} ${f(b[0])} ${f(b[1])} `
  })
  return d + `L${f(p[0][0] + 2)} ${f(p[0][1] + j(0.8))}`
}

function pill(x, y, w, h) {
  const r = h / 2
  return `M${f(x + r)} ${f(y + j())} L${f(x + w - r)} ${f(y + j())} A${r} ${r} 0 0 1 ${f(x + w - r)} ${f(y + h)} L${f(x + r)} ${f(y + h + j())} A${r} ${r} 0 0 1 ${f(x + r + 2)} ${f(y + j(0.8))}`
}

function curve(x1, y1, x2, y2, bx = 0, by = 0) {
  return `M${f(x1)} ${f(y1)} Q${f((x1 + x2) / 2 + bx + j(2))} ${f((y1 + y2) / 2 + by + j(2))} ${f(x2)} ${f(y2)}`
}

function head(x, y, dx, dy) {
  const L = 8
  const a = Math.atan2(dy, dx)
  const p1 = [x - L * Math.cos(a - 0.45), y - L * Math.sin(a - 0.45)]
  const p2 = [x - L * Math.cos(a + 0.45), y - L * Math.sin(a + 0.45)]
  return `M${f(p1[0])} ${f(p1[1])} L${f(x)} ${f(y)} L${f(p2[0])} ${f(p2[1])}`
}

// Pencil stroke: the line plus a faint offset copy.
function Pencil({ d, w = 1.5, dash }) {
  return (
    <>
      <path d={d} strokeWidth={w} strokeDasharray={dash} />
      <path d={d} strokeWidth={1} strokeDasharray={dash} opacity={0.32} transform="translate(1 0.8)" />
    </>
  )
}

function Note({ x, y, children, size = 21, color = 'var(--pencil)', anchor = 'middle' }) {
  return (
    <text x={x} y={y} textAnchor={anchor} stroke="none" fill={color} style={{ fontFamily: 'var(--font-hand)', fontSize: size }}>
      {children}
    </text>
  )
}

// Build every path once, at module load, so the wobble never changes between renders.
const hosts = [20, 145, 270]
const cyl = { cx: 352, cy: 22, w: 46, h: 46 }
const paths = {
  api: pill(14, 24, 84, 36),
  apiArrow: curve(100, 42, 144, 42, 0, -4),
  apiHead: head(146, 42, 1, 0),
  control: wobblyRect(150, 14, 150, 54),
  state: `M${cyl.cx - cyl.w / 2} ${cyl.cy} a${cyl.w / 2} 7 0 1 0 ${cyl.w} 0 a${cyl.w / 2} 7 0 1 0 ${-cyl.w} 0 M${cyl.cx - cyl.w / 2} ${cyl.cy} v${cyl.h} a${cyl.w / 2} 7 0 0 0 ${cyl.w} 0 v${-cyl.h}`,
  stateLink: curve(302, 42, 327, 42),
  fan: hosts.map((hx, i) => {
    const src = [200, 225, 250][i]
    const tx = hx + 52
    return { line: curve(src, 70, tx, 184, i === 0 ? -20 : i === 2 ? 20 : 0, 0), tip: head(tx, 186, (tx - src) * 0.15, 1) }
  }),
  hosts: hosts.map((hx, i) => ({
    box: wobblyRect(hx, 190, 105, 104),
    vms: [0, 1, 2, 3].map((k) => {
      const vx = hx + 14 + (k % 2) * 42
      const vy = 224 + Math.floor(k / 2) * 32
      return { d: wobblyRect(vx, vy, 34, 24), busy: k === i % 4, vx, vy }
    }),
    drop: `M${hx + 52} 296 v24`,
  })),
  heartbeat: 'M30 186 C 20 130, 70 92, 146 66',
  heartbeatHead: head(148, 65, 1, -0.4),
  network: 'M12 324 q 20 -6 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0',
}

function SystemSketch() {
  return (
    <figure className="sketch">
      <svg
        viewBox="0 0 400 420"
        role="img"
        aria-label="Hand-drawn sketch: an API calls a control plane with a state store, which manages several hosts running VMs on a shared network."
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <Pencil d={paths.api} />
        <Note x={56} y={48}>API</Note>
        <Pencil d={paths.apiArrow} w={1.4} />
        <Pencil d={paths.apiHead} w={1.4} />

        <Pencil d={paths.control} w={1.7} />
        <Note x={225} y={48} size={23}>control plane</Note>
        <Pencil d={paths.state} w={1.4} />
        <Note x={cyl.cx} y={cyl.cy + 34} size={17}>state</Note>
        <Pencil d={paths.stateLink} w={1.2} dash="4 4" />

        <path d="M310 90 q -4 -10 -10 -16" stroke="var(--pen)" strokeWidth="1.4" />
        <path d={head(299, 73, -0.6, -1)} stroke="var(--pen)" strokeWidth="1.4" />
        <Note x={306} y={106} size={22} color="var(--pen)" anchor="start">Azure</Note>

        {paths.fan.map((a, i) => (
          <g key={`fan-${i}`}>
            <Pencil d={a.line} w={1.3} />
            <Pencil d={a.tip} w={1.3} />
          </g>
        ))}

        {paths.hosts.map((h, i) => (
          <g key={`host-${i}`}>
            <Pencil d={h.box} w={1.6} />
            <Note x={hosts[i] + 12} y={212} size={18} color="var(--muted)" anchor="start">host</Note>
            {h.vms.map((vm, k) => (
              <g key={k}>
                <Pencil d={vm.d} w={1.1} />
                {vm.busy &&
                  [0, 1, 2, 3].map((n) => (
                    <path key={n} d={`M${vm.vx + 3 + n * 7} ${vm.vy + 22} l8 -19`} strokeWidth="0.9" opacity="0.6" />
                  ))}
              </g>
            ))}
            <Pencil d={h.drop} w={1.2} />
          </g>
        ))}

        <Pencil d={paths.heartbeat} w={1.1} dash="3 5" />
        <Pencil d={paths.heartbeatHead} w={1.1} />
        <Note x={0} y={98} size={16} color="var(--muted)" anchor="start">heartbeats</Note>

        <Pencil d={paths.network} w={1.3} />
        <Note x={14} y={350} size={17} color="var(--muted)" anchor="start">network</Note>

        <path
          d="M24 366 q 0 10 12 10 L186 376 q 12 0 14 10 q 2 -10 14 -10 L366 376 q 12 0 12 -10"
          stroke="var(--pen)"
          strokeWidth="1.4"
        />
        <Note x={200} y={410} size={22} color="var(--pen)">data plane · OCI</Note>
      </svg>
      <figcaption>fig. 1 — VM architecture</figcaption>
    </figure>
  )
}

export default SystemSketch
