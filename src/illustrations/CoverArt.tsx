import { useId } from 'react'
import { Leaves, Spark, TeaGlass } from './props'

const hillHomes = [
  [151, 235, .7], [194, 224, .54], [225, 243, .83], [264, 228, .66],
  [301, 242, .53], [401, 210, .7], [444, 200, .6], [473, 220, .85], [532, 207, .58],
]

export function CoverArt() {
  const id = useId()
  return <svg className="cover-art" viewBox="0 0 660 674" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <linearGradient id={id + 'sky'} x2=".12" y2="1">
        <stop stopColor="#e9ba8d" /><stop offset=".45" stopColor="#f8ddb1" /><stop offset="1" stopColor="#ead5a7" />
      </linearGradient>
      <linearGradient id={id + 'table'} x2=".16" y2="1">
        <stop stopColor="#e0aa76" /><stop offset=".48" stopColor="#cb8e60" /><stop offset="1" stopColor="#b77b55" />
      </linearGradient>
      <linearGradient id={id + 'cloth'} x2=".7" y2="1">
        <stop stopColor="#f2e5c5" /><stop offset="1" stopColor="#ddc7a4" />
      </linearGradient>
      <linearGradient id={id + 'pot'} x2="1" y2=".2">
        <stop stopColor="#b66f54" /><stop offset=".6" stopColor="#d59878" /><stop offset="1" stopColor="#a66b53" />
      </linearGradient>
      <radialGradient id={id + 'light'}>
        <stop stopColor="#fff5ce" stopOpacity=".85" /><stop offset="1" stopColor="#fff1ce" stopOpacity="0" />
      </radialGradient>
      <filter id={id + 'grain'} x="0%" y="0%" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency=".47" numOctaves="3" stitchTiles="stitch" />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <pattern id={id + 'weave'} width="11" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(-8)">
        <path d="M0 1h11M0 6h11M3 0v10m6-10v10" stroke="#977c61" strokeWidth=".48" opacity=".44" />
      </pattern>
    </defs>
    <rect width="660" height="674" fill={`url(#${id}sky)`} />
    <ellipse cx="428" cy="125" rx="216" ry="192" fill={`url(#${id}light)`} />
    <circle cx="444" cy="109" r="54" fill="#ffedbc" opacity=".82" />
    <circle cx="442" cy="109" r="62" fill="none" stroke="#fce9bc" strokeWidth="2" opacity=".62" />
    <path d="M0 206q70-70 157-38 58 26 126 18 44-12 114-43 74-27 143 5 57 22 120 4v214H0Z" fill="#c3ad8d" opacity=".47" />
    <path d="M0 204q89-37 151 12 53 37 115 11 89-24 136-29 76-12 129 20 62 23 129 10v166H0Z" fill="#aab094" opacity=".7" />
    <path d="M0 246q72-28 147 5 78 29 170 10 66-4 122 16 104 28 221-34v113H0Z" fill="#929a79" opacity=".57" />
    <path d="M0 299q116-44 204-6 96 41 200 7 108-31 256 14v81H0Z" fill="#a3a580" />
    <path d="M0 319q87-43 184-17 101 33 180 15 74-18 144-23 74-8 152 25m-660-8q111-31 187-7m205 1q83-27 155-22" fill="none" stroke="#d8c59b" strokeWidth="3" opacity=".65" />
    {hillHomes.map(([x, y, scale], i) => <g key={x} transform={`translate(${x} ${y}) scale(${scale})`} opacity=".76">
      <path d="M-14 1h26v16h-26z" fill={i % 2 ? '#e6d0a8' : '#eac8a0'} />
      <path d="m-19 3 16-12 20 12" fill={i % 2 ? '#9c8b76' : '#af7862'} />
      <path d="M-6 7h3m8 0h3" stroke="#856e5a" strokeWidth="2" />
    </g>)}
    <path d="M182 139q13-12 26 0 11-15 23-10m87 27q9-8 16 0 7-9 15-7" fill="none" stroke="#977963" strokeWidth="1.7" opacity=".56" strokeLinecap="round" />
    <g opacity=".44" fill="none" stroke="#fff0cf" strokeWidth="3" strokeLinecap="round">
      <path d="M74 118q32-9 65-5m-45-4 14-2m401 19q37 0 61-10m-36 17 66-9M223 76q43-6 79 1m-26 7 19-1" />
    </g>
    <path d="M0 0h36l8 327H0zM622 0h38v347l-33-10z" fill="#b98965" />
    <path d="M11 0h17l6 322H12zM629 0h12v335l-10-2z" fill="#e4b987" />
    <path d="M36 0l8 327M622 0l5 337M27 0l7 310" fill="none" stroke="#9c6c50" strokeWidth="2.4" />
    <path d="M0 318q277 1 660 2l0 31H0Z" fill="#aa7657" />
    <path d="M0 317q328-4 660 2v9q-330-2-660-1z" fill="#e7ba8e" />
    <path d="M0 334l660 1" stroke="#8f634e" strokeWidth="3" opacity=".59" />
    <path d="M0 345q258-4 660 0v329H0Z" fill={`url(#${id}table)`} />
    <path d="M0 357q310-12 660-7m-660 53q275-19 660-13M0 475q358-44 660-42M0 562q281-52 660-61M0 668q345-66 660-68" fill="none" stroke="#8d593e" strokeWidth="2.1" opacity=".48" />
    <path d="M0 359q334-9 660-7M0 406q330-24 660-12M0 479q358-44 660-41M0 567q343-55 660-60M0 673q343-69 660-68" fill="none" stroke="#f1bc8b" strokeWidth="2" opacity=".6" />
    <g fill="none" stroke="#a36344" strokeLinecap="round" opacity=".31">
      <path d="M18 446q127-20 227-16m-220 22q48-8 78-9m330-76q96-3 163 1m-106 5 99 1M3 603q91-22 146-25m-35 12 22-4m378-133q58-7 129-4m-49 10 51-2M19 644q54-17 112-25m-73 18 37-8m485-67 80-3m-96 16 55-4" />
      <path d="M73 513q48-15 86-11-10 9-56 12-29 1-13-4 9-3 25-2m410 128q100-9 134-5" strokeWidth="1.8" />
    </g>
    <path d="M75 348h71l147 326H130zM171 347h22l224 327h-33zM505 348h29l126 146v51z" fill="#7e5040" opacity=".12" />
    <path d="M201 456q145-46 270-44l128 176Q444 627 269 674l-119-33Z" fill="#754d3b" opacity=".23" />
    <path d="M189 446q144-38 275-40l124 179q-166 37-331 78l-114-28Z" fill={`url(#${id}cloth)`} stroke="#ad8b69" strokeWidth="1.4" />
    <path d="M189 446q144-38 275-40l124 179q-166 37-331 78l-114-28Z" fill={`url(#${id}weave)`} opacity=".7" />
    <path d="M201 458q135-34 256-41l113 161q-174 39-315 76l-101-25m41-170-42 165m37-146q107-31 235-46" fill="none" stroke="#a68c6d" strokeWidth="1.5" opacity=".65" />
    <path d="m153 637-7 9m15-6-5 10m16-8-4 11m17-7-4 9m17-6-3 10m17-6-3 10m17-6-2 9m16-6-2 8m27-6 4 8m9-12 4 8m12-12 4 7m12-12 4 8m12-12 3 7m12-12 4 8m11-12 4 8m12-13 4 8m12-12 4 8m12-12 4 8m13-12 4 7m12-12 4 8m13-12 4 7m12-12 4 8m13-13 4 8m13-11 4 7m13-11 4 7m13-11 4 7m13-12 4 7" stroke="#e8d7b7" strokeWidth="2" strokeLinecap="round" />
    <ellipse cx="100" cy="428" rx="82" ry="14" fill="#754a37" opacity=".24" />
    <g className="cover-plant">
      <path d="M96 348q15-89-13-146-11-23-33-40m49 181q-8-65 15-100 18-30 46-44m-61 142q-24-46-63-66m62 54q12-27 45-39" fill="none" stroke="#6f7758" strokeWidth="3" strokeLinecap="round" />
      <g fill="#83906b" stroke="#6d7959" strokeWidth="1">
        <path d="M75 195q-31-1-37-39 30 6 37 39M58 175q-27-8-30-30 21 2 30 30M89 229q-36-4-49-33 35 0 49 33m-1-15q-3-32 17-56 17 37-17 56m8 47q-32-2-55-29 38-9 55 29m4 1q-3-40 23-56 10 30-23 56m25-34q4-32 36-48 0 31-36 48m22-16q17-25 42-23-11 28-42 23m-39 58q15-28 48-29-12 31-48 29M61 293q-30 6-48-16 30-12 48 16m18 15q-27-9-23-42 26 12 23 42m39 3q13-29 44-25-16 24-44 25" />
      </g>
      <path d="M94 345q-1-95 10-176m11 86 36-23m-55 13-42-12m70-12 31-31m-83 15-25-37m17 117-41-9" fill="none" stroke="#b0ad82" strokeWidth="1.2" />
    </g>
    <path d="M50 348q45-8 92 0l-14 67q-10 13-34 13-31-1-33-14Z" fill={`url(#${id}pot)`} stroke="#8d5b47" strokeWidth="2" />
    <path d="M56 363q39 10 79 0m-65 44 3 7m12-41q-2 26 4 42m24-38-4 34" fill="none" stroke="#e7ad89" strokeWidth="2" opacity=".67" />
    <ellipse cx="96" cy="350" rx="49" ry="12" fill="#a0654d" stroke="#8b5a45" strokeWidth="2" />
    <ellipse cx="96" cy="348" rx="39" ry="7.5" fill="#6f5c42" />
    <path d="M97 350q7-13 4-25" fill="none" stroke="#777e57" strokeWidth="3" strokeLinecap="round" />
    <ellipse cx="421" cy="480" rx="99" ry="17" fill="#926344" opacity=".14" />
    <TeaGlass x={422} y={369} scale={1.05} detail />
    <ellipse cx="286" cy="527" rx="110" ry="22" fill="#8c5c43" opacity=".16" />
    <TeaGlass x={278} y={410} scale={1.13} detail />
    <g transform="translate(471 546) rotate(-12)">
      <ellipse cy="13" rx="95" ry="32" fill="#a16a4f" opacity=".25" />
      <path d="M-91 0Q-82-36 0-38 82-36 91 0 82 36 0 38-82 35-91 0Z" fill="#d8b59b" stroke="#a67a60" strokeWidth="2" />
      <path d="M-91-5Q-82-37 0-40 82-37 91-5 82 27 0 29-82 27-91-5Z" fill="#f4dfbd" stroke="#b58c69" strokeWidth="1.4" />
      <ellipse cy="-5" rx="71" ry="23" fill="#e5c7a1" opacity=".72" stroke="#c19a78" strokeWidth="1.4" />
      {[-1, 0, 1].map((n) => <g key={n} transform={`translate(${n * 30} ${n * 3 - 4}) rotate(${n * 13})`}>
        <path d="M-23-11q-4 12 2 20 18 5 39 0 7-9 3-18z" fill="#9a603e" />
        <path d="M-22-13q20-7 41 1 6 7 1 14-20 6-42 0-5-6 0-15z" fill="#d59e60" stroke="#ac7349" strokeWidth="1.5" />
        <path d="M-13-10h24m-21 8H9" stroke="#eac18b" strokeWidth="1.3" strokeLinecap="round" />
        <path d="M-11-6h1m8 1h1m9-1h1m7-1h1" stroke="#a47650" strokeWidth="1.5" strokeLinecap="round" />
      </g>)}
    </g>
    <g opacity=".75"><Leaves x={73} y={542} scale={1.38} color="#777f59" /><Leaves x={92} y={539} scale={.72} color="#a0a477" /></g>
    <Spark x={512} y={312} scale={.8} color="#ffe4ad" /><Spark x={191} y={349} scale={.55} color="#fff0c4" />
    <rect width="660" height="674" filter={`url(#${id}grain)`} opacity=".22" style={{ mixBlendMode: 'multiply' }} />
  </svg>
}
