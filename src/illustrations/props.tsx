import { useId } from 'react'

export function TeaGlass({ x = 0, y = 0, scale = 1, steam = true, detail = false }: {
  x?: number
  y?: number
  scale?: number
  steam?: boolean
  detail?: boolean
}) {
  const id = useId()
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <defs>
        <linearGradient id={id + 'tea'} x2="0" y2="1">
          <stop stopColor="#e4ae71" />
          <stop offset=".6" stopColor="#ce874f" />
          <stop offset="1" stopColor="#ad653e" />
        </linearGradient>
        <linearGradient id={id + 'glass'} x2="1" y2=".8">
          <stop stopColor="#ffedcd" stopOpacity=".8" />
          <stop offset=".5" stopColor="#f8c890" stopOpacity=".16" />
          <stop offset="1" stopColor="#fff4d7" stopOpacity=".64" />
        </linearGradient>
      </defs>
      {steam && <g className="tea-steam" fill="none" strokeLinecap="round">
        <path d="M-19-24c-29-27 26-47 7-78-12-20-10-30 1-46" stroke="#fff8e9" strokeWidth="5" opacity=".78" />
        <path d="M8-25c28-29-17-48-4-71 8-15 21-21 15-41" stroke="#fff6e5" strokeWidth="4" opacity=".69" />
        <path d="M26-24c20-23-2-33 5-53" stroke="#fff6e5" strokeWidth="2.5" opacity=".57" />
      </g>}
      <ellipse cy="117" rx="57" ry="11" fill="#6e3d2a" opacity=".18" />
      <path d="M-55 2-40 103Q-38 118 0 119q36 0 40-15L55 2Z" fill={`url(#${id}glass)`} stroke="#78513c" strokeWidth="2.4" />
      <path d="M-50 24q50 13 100 0l-13 77q-2 12-37 13-33-1-37-13Z" fill={`url(#${id}tea)`} />
      <ellipse cy="24" rx="50" ry="10" fill="#f4c588" stroke="#a06b48" strokeWidth="1.4" />
      <path d="M-44 26q13-6 27-5m-8 5q25-7 51-3m-7 5 15-2" fill="none" stroke="#fff0bd" strokeWidth="2" opacity=".7" strokeLinecap="round" />
      <path d="M-51 14-39 98M-33 18l8 88m13-85 3 89m20-89-3 90m23-93-9 91m26-94-12 86" fill="none" stroke="#fce3b9" strokeWidth="3" opacity=".6" />
      <path d="M-40 104q38 18 78 0m-82-66 10 54m68-53-8 53" fill="none" stroke="#8f563a" opacity=".52" strokeWidth="1.4" />
      <ellipse cy="1" rx="55" ry="14" fill="none" stroke="#77533f" strokeWidth="2.1" />
      <path d="M-51 2q14 11 54 11 32 0 47-10M-37 107q19 11 52 7" fill="none" stroke="#fff0cc" strokeWidth="3" opacity=".85" strokeLinecap="round" />
      {detail && <g fill="#fff2ce" opacity=".58">
        <circle cx="-25" cy="23" r="1.8" /><circle cx="10" cy="19" r="1.4" /><circle cx="30" cy="24" r="1.3" />
        <circle cx="-30" cy="38" r="1.4" /><circle cx="29" cy="48" r="1.1" />
      </g>}
    </g>
  )
}

export function Spark({ x, y, scale = 1, color = '#ae7754' }: { x: number; y: number; scale?: number; color?: string }) {
  return <path transform={`translate(${x} ${y}) scale(${scale})`} d="M0-10Q1 0 9 0 0 1 0 10-1 1-9 0-1 0 0-10Z" fill={color} />
}

export function Leaves({ x = 0, y = 0, scale = 1, color = '#829070' }: {
  x?: number; y?: number; scale?: number; color?: string
}) {
  return <g transform={`translate(${x} ${y}) scale(${scale})`} fill={color} strokeLinecap="round">
    <path d="M0 0q26-5 51-29" fill="none" stroke={color} strokeWidth="1.5" />
    <path d="M13-4Q6-16 12-24 21-18 17-5M23-8q-1-13 8-20 6 9-5 18m10-9q4-14 17-17-1 11-14 17M11-3Q24-3 28 5 16 9 11-3m13-7Q38-11 43-5 33 3 24-10m13-9q13-5 19 1-10 9-19-1" />
  </g>
}

export function Tree({ x = 0, y = 0, scale = 1, dusk = false }: {
  x?: number; y?: number; scale?: number; dusk?: boolean
}) {
  const greens = dusk ? ['#6b7482', '#778292', '#939497'] : ['#aeb397', '#9ba582', '#c3c29a']
  return <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <path d="M-24 271q20-15 34-69 13-55 4-133l16-19 13 109 46-49 10 7-53 75q1 57 25 77c-35-6-59-5-95 2Z" fill={dusk ? '#82767b' : '#a47d62'} />
    <path d="M15 256q19-71 15-161m6 92q13-19 30-33M2 266l21-29" fill="none" stroke={dusk ? '#645f6b' : '#7d604c'} strokeWidth="2.2" opacity=".65" />
    <g className="tree-canopy">
      <path d="M-119 97c-7-42 31-69 72-64 2-35 47-57 79-38 30-25 80-15 92 14 49-11 99 25 87 63 30 36-6 66-39 61-16 31-59 42-86 23-31 27-69 22-91-4-42 22-105-4-104-30z" fill={greens[0]} />
      <path d="M-108 83c15-38 56-40 86-27 17-41 54-38 79-19 20-30 70-24 83 10 42-9 72 15 61 46-14 20-48 15-66 11-20 32-51 36-78 17-38 22-64 11-80-8-38 20-78 4-85-30z" fill={greens[1]} opacity=".81" />
      <path d="M-97 64q28-37 74-18m35-30q23-24 53-7m28 12q26-14 47 10m21 13q24-7 37 15M-68 106q24 18 48 1m104 24q25 4 42-11" fill="none" stroke={greens[2]} strokeWidth="5" opacity=".8" strokeLinecap="round" />
      <g opacity=".68"><Leaves x={-60} y={82} scale={.49} color={greens[2]} /><Leaves x={34} y={83} scale={.62} color={greens[2]} /><Leaves x={109} y={69} scale={.55} color={greens[2]} /></g>
    </g>
  </g>
}
