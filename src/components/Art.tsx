import type { ReactNode } from 'react'

// Hình minh họa vẽ bằng nét, dùng khi dịch vụ, bài viết, khóa học chưa có ảnh.
const Node = ({ x, y, r = 26, children }: { x: number; y: number; r?: number; children?: ReactNode }) => (
  <g transform={`translate(${x} ${y})`}><circle r={r} fill="#0b2f52" stroke="#fff" strokeWidth="2" />{children}</g>
)
const drop = <path d="M0-12C7-3 9 1 9 5a9 9 0 0 1-18 0c0-4 2-8 9-17Z" />
const bolt = <path d="M3-13-8 3h7l-2 10L8-3H1l2-10Z" />
const plant = <path d="M-12 11V-3l8 5v-5l8 5v-13h7v22Z" />
const leaf = <path d="M-10 11C-10-6 0-12 13-12 13 5 5 11-8 9M-10 11C-6 3-1-1 5-5" />

const scenes = {
  factory: (
    <>
      <circle cx="200" cy="150" r="84" className="art-flow" strokeWidth="5" stroke="#7fe3e6" />
      <Node x={200} y={66}>{plant}</Node><Node x={284} y={150}>{bolt}</Node>
      <Node x={200} y={234}>{leaf}</Node><Node x={116} y={150}>{drop}</Node>
      <path d="M170 172v-32l20 12v-12l20 12v-34h18v54Z" strokeWidth="3" />
    </>
  ),
  chart: (
    <>
      <rect x="58" y="112" width="76" height="76" rx="8" fill="#0b2f52" strokeWidth="3" />
      <rect x="80" y="134" width="32" height="32" rx="4" stroke="#7fe3e6" strokeWidth="3" />
      <path d="M72 112V98m16 14V98m16 14V98m16 14V98M72 188v14m16-14v14m16-14v14m16-14v14" />
      <path d="M134 130h40l18-24h28M134 150h86M134 170h40l18 24h28" className="art-flow" stroke="#7fe3e6" strokeWidth="4" />
      <rect x="220" y="76" width="126" height="148" rx="10" fill="#0b2f52" strokeWidth="3" />
      <path d="M244 200v-34m26 34v-56m26 56v-44m26 44v-78" stroke="#7fe3e6" strokeWidth="10" strokeLinecap="butt" />
      <path d="M240 128l28-20 24 10 32-28" strokeWidth="3" />
    </>
  ),
  shield: (
    <>
      <circle cx="176" cy="150" r="88" strokeWidth="3" />
      <ellipse cx="176" cy="150" rx="38" ry="88" /><path d="M88 150h176M100 106h152M100 194h152" />
      <path d="M22 150h66" className="art-flow" stroke="#7fe3e6" strokeWidth="4" />
      <path d="M268 112l54 20v42c0 36-22 58-54 74-32-16-54-38-54-74v-42Z" fill="#0b2f52" strokeWidth="4" />
      <path d="M244 180l18 18 34-38" stroke="#7fe3e6" strokeWidth="7" />
    </>
  ),
  leaf: (
    <>
      <path d="M52 84h52v28h52v34h52v32h52v26h88" className="art-flow" stroke="#7fe3e6" strokeWidth="5" />
      <path d="M52 236V84m52 152V112m52 124v-90m52 90v-58m52 58v-32M36 236h328" />
      <path d="M232 148c0-62 38-92 112-94 0 72-32 104-92 98M232 148c18-34 40-52 74-68" fill="#0b2f52" strokeWidth="4" />
      <text x="50" y="66" fill="#fff" stroke="none" fontSize="24" fontWeight="600">CO₂</text>
    </>
  ),
  people: (
    <>
      <rect x="92" y="52" width="216" height="118" rx="10" fill="#0b2f52" strokeWidth="3" />
      <path d="M120 142l38-34 30 18 44-46 46 22" className="art-flow" stroke="#7fe3e6" strokeWidth="5" />
      {[120, 200, 280].map((x) => (
        <g key={x}><circle cx={x} cy="208" r="16" fill="#0b2f52" strokeWidth="3" /><path d={`M${x - 30} 262c0-22 12-32 30-32s30 10 30 32`} fill="#0b2f52" strokeWidth="3" /></g>
      ))}
    </>
  ),
}
type Scene = keyof typeof scenes
const alias: Record<string, Scene> = { recycle: 'factory', bolt: 'chart', globe: 'shield' }
const byId: Scene[] = ['chart', 'factory', 'leaf', 'shield']

export function Art({ name, id = 0, fit = 'slice', className = '' }: { name?: string | null; id?: number; fit?: 'slice' | 'meet'; className?: string }) {
  const scene: Scene = name ? (name in scenes ? (name as Scene) : alias[name] ?? 'leaf') : byId[id % 4]
  return (
    <div className={`art art-${scene} ${className}`} aria-hidden="true">
      <svg viewBox="0 0 400 300" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" preserveAspectRatio={`xMidYMid ${fit}`} className="size-full">
        <g opacity=".28">
          <path d="M0 40h60l24 24M0 270h90l20-20M400 30h-70l-26 26M400 262h-56l-22-22M340 300v-24M30 0v20l22 22M372 0v90l-18 18" />
          {[[84, 64], [110, 250], [304, 56], [322, 240], [354, 108]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="5" />)}
        </g>
        {/* Thu nhỏ quanh tâm để không bị cắt khi khung ảnh dẹt */}
        <g transform="translate(200 150) scale(.76) translate(-200 -150)">{scenes[scene]}</g>
      </svg>
    </div>
  )
}

/** Mạch điện nền như trong profile, có tín hiệu chạy dọc theo đường. */
export function Circuit({ className = '' }: { className?: string }) {
  const lines = ['M0 90h150l60 60h170l50-50h170', 'M80 400v-90l60-60h190l70 70h200', 'M600 210H470l-40-40H290l-60-60V0', 'M600 40H460L420 0', 'M200 400v-60l40-40h110l60 60v40', 'M600 380H520l-40-40']
  return (
    <svg viewBox="0 0 600 400" fill="none" preserveAspectRatio="xMaxYMid slice" className={`pointer-events-none ${className}`} aria-hidden="true">
      <g stroke="#7fe3e6" strokeWidth="1.5" opacity=".38">
        {lines.map((d) => <path key={d} d={d} />)}
        {[[430, 100], [330, 250], [290, 170], [140, 250], [460, 40], [350, 300], [480, 340]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="5" fill="#0e4766" />)}
      </g>
      <g stroke="#b9fbfa" strokeWidth="2.5" strokeLinecap="round">{lines.slice(0, 3).map((d) => <path key={d} d={d} pathLength={100} className="signal" />)}</g>
    </svg>
  )
}
