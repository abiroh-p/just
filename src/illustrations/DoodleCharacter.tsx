type Pose = 'stand' | 'wave' | 'walk' | 'sit' | 'point' | 'note' | 'scratch' | 'retrieve-note' | 'present-note'
type Expression = 'smile' | 'awkward' | 'happy' | 'thoughtful' | 'tease' | 'calm'

export function DoodleCharacter({
  x, y, person = 'abi', scale = 1, pose = 'stand', expression = 'smile', look = 0,
  lookingDown = false, outline = '#61483c',
}: {
  x: number; y: number; person?: 'abi' | 'natasha'; scale?: number
  pose?: Pose; expression?: Expression; look?: -1 | 0 | 1; lookingDown?: boolean; outline?: string
}) {
  const natasha = person === 'natasha'
  const shirt = natasha ? '#d9a291' : '#a6b595'
  const seam = natasha ? '#ba806f' : '#80926f'
  const hair = natasha ? '#60473e' : '#614638'
  const seated = pose === 'sit'
  const legs = seated ? 'M-15-41q2 13-4 25l-8 4m40-29q15 8 16 21l7 3'
    : pose === 'walk' ? 'M-13-42q3 18-13 29l-13 4m52-34q-5 13 7 23l12 6'
      : 'M-15-42q2 20-4 30l-9 3m40-33q-2 16 5 30l9 3'
  const arms = armPaths[pose]
  const mouth = expression === 'awkward' ? 'M-6-115q6-3 12 1'
    : expression === 'thoughtful' ? 'M-5-116q5 2 10 0'
      : expression === 'happy' ? 'M-7-117q8 5 15-1-2 12-9 10-6-1-6-9Z'
        : expression === 'tease' ? 'M-6-116q10 7 16-3'
          : expression === 'calm' ? 'M-5-116q5 4 10 0' : 'M-7-116q7 7 14-1'
  return <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <ellipse cy="-5" rx={seated ? 42 : 33} ry="7" fill="#5a463a" opacity=".14" />
    <g className={pose === 'walk' ? 'doodle-walk' : 'doodle-idle'} stroke={outline} strokeWidth="2.7" strokeLinecap="round" strokeLinejoin="round">
      {natasha && <path d="M-32-130q-13 23-8 43 5 11 26 4l31 2q25 4 22-22l-9-36Z" fill={hair} />}
      <path d={legs} fill="none" stroke="#665449" strokeWidth="4.4" />
      <path d="M-20-82q22-11 41 1 10 13 8 38-15 8-56 3 0-29 7-42Z" fill={shirt} />
      <path d="M-21-45q19 7 44-.2m-35-40q13 12 26 1" fill="none" stroke={seam} strokeWidth="1.5" />
      <path d={arms} fill="none" />
      {pose === 'wave' && <g fill="none" stroke="#9b6b51" strokeWidth="1.8">
        <path d="M-57-112l-4-7m10 6-1-9m7 11 3-8m-12 16q-11-3-13-11" />
      </g>}
      <path d="M-11-101v12q9 6 19-1l1-15" fill="#e9b991" />
      <g className="doodle-head" data-lowered={lookingDown || undefined}>
        <path d="M-33-131q-9-6-11 3 0 10 12 12m63-15q10-8 12 1 1 10-11 13" fill="#ecc19d" />
        <path d="M-33-144q12-24 43-17 25 4 27 30 0 27-20 35-15 7-34 1-21-9-20-32Z" fill="#f3cca8" />
        {natasha
          ? <path d="M-35-125q-8-7-4-19 7-25 35-24 30-1 40 22 4 9 0 21-15-10-21-26-14 17-46 21l-3 12Z" fill={hair} />
          : <path d="M-35-126q-11-5-5-20 2-6 10-11l-2-6q10 1 16 3 16-13 36-2l10 11q13 4 7 25l-6-12-6-8q-14 6-36 5-9 0-18-2l-3 19Z" fill={hair} />}
        <path d="M-28-152q19-15 43-8" stroke="#906957" strokeWidth="1.7" fill="none" opacity=".8" />
        <g fill="#594136" stroke="none" className="doodle-eyes" transform={`translate(${look * 4} ${lookingDown ? 3 : 0})`}>
          <ellipse cx="-13" cy="-128" rx="2.5" ry="3.2" /><ellipse cx="13" cy="-128" rx="2.5" ry="3.2" />
        </g>
        {expression === 'tease' && <path d="M7-135q8-6 13-2" fill="none" strokeWidth="1.8" />}
        <circle cx="-22" cy="-118" r="4.2" fill="#d78d7f" opacity=".48" stroke="none" />
        <circle cx="22" cy="-118" r="4.2" fill="#d78d7f" opacity=".48" stroke="none" />
        <path d={mouth} fill={expression === 'happy' ? '#825147' : 'none'} stroke="#704f43" strokeWidth="1.7" transform={`translate(${look * 2} 0)`} />
        {natasha && <path d="m-28-143 7-4m-5 9 9-4" fill="none" stroke="#e5ae91" strokeWidth="2.6" />}
      </g>
      {pose === 'scratch' && <g className="doodle-scratch" fill="none">
        <path d="M-44-135q2-4 6-3m-15-5-3-5m9 3-1-6" strokeWidth="1.7" />
      </g>}
      {pose === 'retrieve-note' && <g className="doodle-retrieve-note" transform="translate(30 -53) rotate(12)">
        <path d="M-15-13h22l8 8v17h-30Z" fill="#fff3db" strokeWidth="1.6" />
        <path d="M7-13v8h8m-25 9h18" fill="none" stroke="#b99878" strokeWidth="1.2" />
      </g>}
      {pose === 'note' && <g transform="translate(-3 -63) rotate(-6)">
        <rect x="-22" y="-18" width="44" height="31" rx="2" fill="#fff1d5" strokeWidth="1.6" />
        <path d="M-15-8h29m-25 6h24m-24 6h13" stroke="#bd9579" strokeWidth="1.2" />
      </g>}
    </g>
  </g>
}

const armPaths: Record<Pose, string> = {
  stand: 'M-20-77q-17 9-18 29m58-29q15 6 17 28',
  walk: 'M-20-77q-17 9-18 29m58-29q15 6 17 28',
  wave: 'M-20-76q-26 1-29-26l-1-12m69 39q20 12 15 33',
  sit: 'M-18-77q-15 14-9 23l15 4m30-27q16 11 9 19l-14 6',
  point: 'M-21-77q-14 11-12 30m54-29q16 5 32-4l13-5',
  note: 'M-22-77q-15 20 5 24l11-5m27-18q14 17-5 24l-11-6',
  scratch: 'M-20-76q-25-2-33-24-6-18 12-35m61 58q15 6 17 28',
  'retrieve-note': 'M-20-77q-17 9-18 29m58-29q19 8 14 23l-7 5',
  'present-note': 'M-22-77q-18-2-34 5l-3 11m79-16q18-2 35 4l4 11',
}
