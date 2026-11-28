import { useId } from 'react'
import type { ReactNode } from 'react'
import { storyConfig } from '../data/config'
import { apologyNote, isStudyCue, studyCaptions } from '../data/story'
import type { Cue, SceneId } from '../data/story'
import { DoodleCharacter } from './DoodleCharacter'
import { Leaves, Spark, TeaGlass, Tree } from './props'

type ArtProps = { cue?: Cue; index: number }
const ground = 'M0 381q174-41 350-20 172 21 350-23v172H0Z'

function PaperStage({ top, bottom, children, label }: {
  top: string; bottom: string; children: ReactNode; label?: string
}) {
  const id = useId()
  return <svg className="scene-art" viewBox="0 0 700 510" preserveAspectRatio="xMidYMid slice"
    role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
    <defs>
      <linearGradient id={id + 'wash'} x2=".18" y2="1"><stop stopColor={top} /><stop offset="1" stopColor={bottom} /></linearGradient>
      <filter id={id + 'grain'}><feTurbulence type="fractalNoise" baseFrequency=".48" numOctaves="2" stitchTiles="stitch" /><feColorMatrix type="saturate" values="0" /></filter>
    </defs>
    <rect width="700" height="510" fill={`url(#${id}wash)`} />
    {children}
    <rect width="700" height="510" filter={`url(#${id}grain)`} opacity=".16" style={{ mixBlendMode: 'multiply' }} />
  </svg>
}

function Hills({ dusk = false }: { dusk?: boolean }) {
  return <>
    <circle cx="542" cy="111" r="51" fill={dusk ? '#f2c894' : '#fff0bd'} opacity=".85" />
    <circle cx="542" cy="111" r="62" fill="none" stroke={dusk ? '#e9c49d' : '#fff0c7'} strokeWidth="2" opacity=".64" />
    <path d="M0 228q99-95 205-51 106 58 219 15 138-63 276 1v210H0Z" fill={dusk ? '#7e8998' : '#c3c3a0'} opacity=".8" />
    <path d="M0 275q101-56 218-26 91 24 173-11 153-58 309-11v190H0Z" fill={dusk ? '#687988' : '#a6b293'} />
    <path d="M0 308q109-48 184-27 117 46 221 28 159-36 295-21v128H0Z" fill={dusk ? '#89918c' : '#bac09e'} />
    <path d="M0 336q94-30 201-20 122 31 205 13 171-29 294-14v118H0Z" fill={dusk ? '#929387' : '#cbca9e'} />
    <path d="M405 123q11-11 22 0 9-11 21-10m125 38q8-8 17-1 8-8 16-7" fill="none" stroke={dusk ? '#ece0c8' : '#a39173'} strokeWidth="2" strokeLinecap="round" opacity=".69" />
    {dusk && <><Spark x={452} y={77} /><Spark x={609} y={64} scale={.58} color="#f4dfb5" /></>}
  </>
}

function PathDetails({ dusk = false }: { dusk?: boolean }) {
  return <>
    <path d={ground} fill={dusk ? '#a39b88' : '#c6c39b'} />
    <path d="M0 486q181-75 374-78 150 1 326-47v108q-175 35-335 41H0Z" fill={dusk ? '#bcaa98' : '#eaddbb'} />
    <path d="M7 479q155-56 352-72 149-5 329-48m-513 135q93-32 185-35m89 13q112-10 156-28" fill="none" stroke={dusk ? '#c5b6a6' : '#f5e9c8'} strokeWidth="2" opacity=".7" />
    <g fill="none" stroke={dusk ? '#777c74' : '#8c9775'} opacity=".72" strokeWidth="2" strokeLinecap="round">
      <path d="m60 425 9-14 1 11 11-6m-42-25 5-9 4 8m514 82 3-11 7 5 6-11m68-17 9-13 2 7 9-7m-152-49 4-9 4 6m-309 51 7-5m278 60 10-3" />
    </g>
    <Leaves x={80} y={459} scale={.55} color={dusk ? '#7f887a' : '#9caa80'} />
    <Leaves x={627} y={408} scale={.62} color={dusk ? '#717d75' : '#889976'} />
  </>
}

function Intro({ cue }: ArtProps) {
  const name = cue === 'name-0' ? storyConfig.narratorName
    : cue === 'name-1' ? storyConfig.nicknames[0] : cue === 'name-2' ? storyConfig.nicknames[1] : null
  return <PaperStage top="#f4dfae" bottom="#e6d2aa">
    <Hills />
    <path d="M60 214q35-14 75-10m435 46q43-12 90 0" fill="none" stroke="#f6e7c6" strokeWidth="4" opacity=".7" />
    <PathDetails />
    <Tree x={86} y={82} scale={1.21} />
    <Tree x={621} y={243} scale={.38} />
    <path d="M151 381q69-19 129-14m-25 30q59-16 109-11" fill="none" stroke="#a5a283" strokeWidth="4" opacity=".4" />
    <g className="intro-arrival">
      <DoodleCharacter x={354} y={439} scale={1.42} pose={cue === 'wave' ? 'wave' : name ? 'note' : 'stand'} expression={cue === 'wave' ? 'awkward' : 'smile'} />
    </g>
    {name && <g key={name} className="art-pop" transform="translate(476 252) rotate(7)">
      <path d="M-68-25q67-6 135 0l2 49q-65 6-136 2Z" fill="#fff0d1" stroke="#ae8563" strokeWidth="2" />
      <path d="M-27-28 25-27l-3 9-46-1Z" fill="#dcac72" opacity=".73" />
      <text textAnchor="middle" y="10" className="art-handwriting">{name}</text>
    </g>}
    <Spark x={438} y={193} scale={.78} /><Spark x={262} y={280} scale={.49} />
  </PaperStage>
}

function Notebook({ x, y, scale = 1, turning = false }: {
  x: number; y: number; scale?: number; turning?: boolean
}) {
  return <g transform={`translate(${x} ${y}) scale(${scale})`} stroke="#a67e61" strokeWidth="1.5" strokeLinejoin="round">
    <path d="M0 4q-16-9-41-3l-10 19q28-5 51 3 23-8 49-3L40 1Q16-5 0 4Z" fill="#f4e1bc" />
    <path d="M0 4v19m-40-16q20-3 31 3m-33 2q19-3 32 3m20-5q11-4 29-3m-30 8q15-5 34-3" fill="none" opacity=".7" />
    {turning && <g className="notebook-turn">
      <path d="M0 4q15-22 37-19l8 22Q19 3 0 23Z" fill="#fff0cc" />
      <path d="M8 6q15-11 28-10" fill="none" opacity=".62" />
    </g>}
  </g>
}

function College({ cue }: ArtProps) {
  return <PaperStage top="#f8e7c3" bottom="#d3a77e">
    <path d="M0 361q328 1 700-8v157H0Z" fill="#b98865" opacity=".44" />
    <path d="m6 423 680-15M0 474l700-14m-600 50 85-143m416 143-94-147" stroke="#ac805e" fill="none" opacity=".45" strokeWidth="2" />
    <path d="M40 71q196-4 351-3v165l-350 2Z" fill="#af805f" stroke="#9c6e55" strokeWidth="3" />
    <path d="M51 82h328l1 139H51Z" fill="#798572" stroke="#e7bf8e" strokeWidth="4" />
    <path d="M78 120q75-8 150 0m-148 15q51-5 84-1m-85 28h100m101-36 62 1m-62 14h40m-25 34h37m-82-74-9 101" fill="none" stroke="#d7ddbb" strokeWidth="2" strokeLinecap="round" opacity=".63" />
    <path d="M432 50h222v240H432Z" fill="#b77c59" />
    <path d="M444 62h198v215H444Z" fill="#f7dd9f" stroke="#e8b986" strokeWidth="5" />
    <path d="M447 207q55-64 114-24 44 26 78-16v109H447Z" fill="#b6bd98" />
    <path d="M447 231q60-43 99-24 53 25 93-11v79H447Z" fill="#9da987" />
    <path d="M545 64v212m-98-109h193" stroke="#af7e5c" strokeWidth="6" />
    <path d="m445 219-225 291h260l162-234v-64L435 479 600 221Z" fill="#ffe7ae" opacity=".29" />
    <path d="M34 403l162-25 54 21-187 30ZM441 381l168-20 72 22-185 29Z" fill="#bd8e68" stroke="#a97858" strokeWidth="2" />
    <DoodleCharacter x={284} y={418} scale={1.19} pose="sit" look={1} expression="smile" />
    <DoodleCharacter x={407} y={418} scale={1.19} person="natasha" pose="sit" look={-1} expression="calm" />
    <path d="m185 389 17 88m291-95-10 88" stroke="#875d46" strokeWidth="9" strokeLinecap="round" />
    <path d="M175 375q165-9 336 0l17 29q-185 6-368 0Z" fill="#c4956b" stroke="#9e7152" strokeWidth="2.5" />
    <path d="M160 404q174 7 368 0v13q-188 8-368 0Z" fill="#a97856" />
    <Notebook x={330} y={375} scale={cue === 'notebook' ? 1.12 : 1} />
    <path d="m390 389 29-8" stroke="#806d54" strokeWidth="3" strokeLinecap="round" />
    <Spark x={470} y={127} scale={.7} color="#fff0ce" /><Spark x={607} y={319} scale={.7} color="#fff0ce" />
  </PaperStage>
}

function SnackPlate({ x, y }: { x: number; y: number }) {
  return <g transform={`translate(${x} ${y})`} strokeWidth="1.4">
    <ellipse rx="41" ry="12" fill="#f2dcba" stroke="#a68063" />
    <path d="m-27 0 12-16L0 0zm18 2 13-19L19 1zM9 2l11-15L34 0z" fill="#d5a15f" stroke="#a87548" />
    <path d="m-19-4 5-7m15 8 4-9m13 9 3-6" stroke="#eac28c" strokeLinecap="round" />
  </g>
}

function Chyaa({ cue }: ArtProps) {
  const walking = cue === 'walk'
  return <PaperStage top="#efc49d" bottom="#e7c59f">
    <Hills /><PathDetails />
    <path d="M2 316V206l66-36 79 24v132zm562-1v-94l57-34 79 29v103z" fill="#c7a68a" opacity=".76" />
    <path d="M1 224l66-54 86 33m414 20 52-35 81 27" fill="none" stroke="#aa7b62" strokeWidth="4" />
    <path d="M263 160h324v192H263Z" fill="#bd8f69" stroke="#946e54" strokeWidth="3" />
    <path d="M280 166h283v123H280Z" fill="#8e7360" />
    <path d="M299 184h249m-249 52h249" stroke="#ac8565" strokeWidth="5" />
    {[313, 340, 367, 484, 512].map((x) => <path key={x} d={`M${x} 218v-26h15v26Z`} fill="#d0aa7d" stroke="#89634b" strokeWidth="1.5" />)}
    <path d="M251 270h346l-9 17H254Z" fill="#dfb17e" stroke="#a27154" strokeWidth="2" />
    <path d="M265 288h322v26H265Z" fill="#b3825f" />
    <path d="M274 352V166m302 180V161" stroke="#a37255" strokeWidth="12" />
    <path d="M260 100q156-13 328 0l29 62H225Z" fill="#b77d60" stroke="#98664e" strokeWidth="2.5" />
    <path d="m276 101-30 61h28l27-63zm57-4-18 65h31l14-66zm68-2-4 67h32l-1-67zm64 1 13 66h30l-17-65zm64 2 26 64h28l-31-63z" fill="#d5aa7b" opacity=".9" />
    <path d="M226 162h390v15q-11 10-26 0-15 10-29 0-17 10-31 0-16 10-30 0-15 10-30 0-15 10-30 0-15 10-30 0-15 10-30 0-15 10-30 0-15 10-30 0-15 10-30 0-17 9-34-2Z" fill="#b18165" stroke="#986b53" strokeWidth="2" />
    <path d="M354 116h131v34H354Z" fill="#edd0a1" stroke="#a77756" strokeWidth="2" />
    <text x="419" y="140" textAnchor="middle" className="art-sign">CHYAA</text>
    {walking ? <g className="scene-arrival">
      <DoodleCharacter x={153} y={449} pose="walk" look={1} scale={1.04} />
      <DoodleCharacter x={248} y={438} person="natasha" pose="walk" look={1} scale={1.04} />
    </g> : <>
      <path d="M158 426h58m291 0h57" stroke="#9e7757" opacity=".52" strokeWidth="11" strokeLinecap="round" />
      <DoodleCharacter x={224} y={439} pose={cue === 'snacks' ? 'point' : 'sit'} look={1} scale={1.08} />
      <DoodleCharacter x={493} y={439} person="natasha" pose="sit" look={-1} scale={1.08} expression="happy" />
    </>}
    <path d="M286 400l5 67m134-66-3 67" stroke="#9b7255" strokeWidth="8" strokeLinecap="round" />
    <path d="M275 383q68-10 157 0l12 20q-81 9-174 0Z" fill="#c59a70" stroke="#9b7255" strokeWidth="2" />
    <TeaGlass x={315} y={363} scale={.23} /><TeaGlass x={394} y={359} scale={.23} />
    <SnackPlate x={358} y={392} />
    <Spark x={569} y={215} scale={.6} color="#ffe8b0" />
  </PaperStage>
}

function Project({ cue }: ArtProps) {
  return <PaperStage top="#e4d1b3" bottom="#cda580">
    <ellipse cx="290" cy="232" rx="257" ry="214" fill="#f4d8a5" opacity=".59" />
    <path d="M59 105q30-20 115 0v110H58Z" fill="#b68a68" stroke="#9b755b" strokeWidth="2.5" />
    <path d="M68 111h97v94H67Z" fill="#d4b38a" />
    <path d="m86 127 25-5 6 28-27 5zM119 156h31v32h-31z" fill="#f7e3be" stroke="#b4926f" strokeWidth="1.5" />
    <path d="M452 101h192m-171 2V66h19v35m10-1V58h25v43m10-1V70h15v32" fill="none" stroke="#a38064" strokeWidth="7" />
    <path d="M588 366q5-101-24-146l-49-38" fill="none" stroke="#7f7456" strokeWidth="7" />
    <path d="M495 191q-7-19 14-30 20-11 38 23l-37 27Z" fill="#a6a37c" stroke="#776c53" strokeWidth="2.5" />
    <path d="m509 211 38-28 46 193-190 1Z" fill="#ffe3a5" opacity=".31" />
    <path d="M563 372h49" stroke="#827454" strokeWidth="8" strokeLinecap="round" />
    <g className="scene-arrival">
      <DoodleCharacter x={235} y={418} pose="sit" expression={cue === 'teams' ? 'thoughtful' : 'happy'} look={1} scale={1.16} />
      <DoodleCharacter x={444} y={418} person="natasha" pose="sit" expression={cue === 'partner' ? 'happy' : 'smile'} look={-1} scale={1.15} />
    </g>
    <path d="M136 398 156 494m404-96-17 96" stroke="#865f4a" strokeWidth="12" />
    <path d="m116 366 465-3 35 34-520 4Z" fill="#c28f67" stroke="#92674e" strokeWidth="2.5" />
    <path d="M96 401l520-4v15l-520 7Z" fill="#a9785b" />
    <path d="M299 314q3-5 8-5h87q6 0 7 6l11 61H288Z" fill="#7b8176" stroke="#685e52" strokeWidth="2.5" />
    <path d="M289 376h124l16 8q0 5-12 5H280q-8 0-8-5Z" fill="#a7a291" stroke="#6f675b" strokeWidth="2" />
    <path d="M327 337h46v17h-46Z" fill="#b6b69d" opacity=".54" />
    <Notebook x={194} y={370} scale={.71} /><Notebook x={474} y={370} scale={.75} />
    {(cue === 'teams' || cue === 'partner') && <g key={cue} className="art-pop" transform="translate(348 163) rotate(-5)">
      <path d="M-91-45h181v67l-84 1-15 18-9-18-73-1Z" fill="#fff0d2" stroke="#ab896b" strokeWidth="2" />
      <text x="0" y="-18" textAnchor="middle" className="art-sign">{cue === 'teams' ? 'MINI-PROJECT' : 'PARTNERS'}</text>
      <text x="0" y="9" textAnchor="middle" className="art-handwriting">{cue === 'teams' ? 'Team draw…' : `${storyConfig.nicknames[0]} + ${storyConfig.friendName}`}</text>
    </g>}
  </PaperStage>
}

function Bestie({ cue }: ArtProps) {
  const sapna = cue === 'sapna' || cue === 'ridhi' || cue === 'bestie'
  const ridhi = cue === 'ridhi' || cue === 'bestie'
  return <PaperStage top="#f2e5ca" bottom="#ebd6b5">
    <path d="M80 0v510m5-510v510" fill="none" stroke="#d9a69a" strokeWidth="1.4" opacity=".65" />
    {[70, 115, 160, 205, 250, 295, 340, 385, 430, 475].map((y) => <path key={y} d={`M0 ${y}h700`} stroke="#b3aa91" strokeWidth="1.2" opacity=".42" />)}
    <path d="M117 440q208-27 492-3" fill="none" stroke="#a58c6f" strokeWidth="2" strokeDasharray="3 7" />
    <DoodleCharacter x={270} y={431} scale={1.4} look={1} expression={cue ? 'awkward' : 'thoughtful'} />
    <DoodleCharacter x={440} y={429} scale={1.4} person="natasha" look={-1} pose={cue === 'bestie' ? 'point' : 'stand'} expression="tease" />
    {sapna && <g className="art-pop" transform="translate(190 161) rotate(-11)">
      <path d="M-59-25q59-6 117 0v49q-51 4-116 1Z" fill="#eec6ad" stroke="#b58772" strokeWidth="2" />
      <text textAnchor="middle" y="9" className="art-handwriting">Sapna</text>
    </g>}
    {ridhi && <g className="art-pop" transform="translate(500 154) rotate(8)">
      <path d="M-59-25q59-6 117 0v49q-51 4-116 1Z" fill="#d8dabc" stroke="#9da385" strokeWidth="2" />
      <text textAnchor="middle" y="9" className="art-handwriting">Ridhi</text>
    </g>}
    {cue === 'bestie' && <g className="art-pop" transform="translate(354 114) rotate(5)">
      <path d="M-64-23q60-8 129 0v43l-38 4 4 16-22-15-72-3Z" fill="#faf1d7" stroke="#b58e6f" strokeWidth="2" />
      <text textAnchor="middle" y="8" className="art-handwriting">your bestie!</text>
    </g>}
    <Spark x={133} y={256} /><Spark x={567} y={268} scale={.8} />
    <path d="M590 367q36 10 28 31-11 16-22 1-6-11 10-11 19 4 22 22m-479-85q-28-9-25-29m5 36-22-1" fill="none" stroke="#b78a70" strokeWidth="2" strokeLinecap="round" />
  </PaperStage>
}

function Bench({ dusk = false, children }: { dusk?: boolean; children: ReactNode }) {
  const wood = dusk ? '#947664' : '#a97958'
  return <>
    <path d="M210 355l-8 102m273-105 12 105m-247-19-5 29m215-29 8 28" stroke={wood} strokeWidth="8" strokeLinecap="round" />
    <path d="M202 344q145-6 276 1v42q-119-3-276 0z" fill={dusk ? '#a08471' : '#bb9066'} stroke={wood} strokeWidth="2.5" />
    <path d="M206 354h268m-269 17h269" stroke={dusk ? '#bb9a87' : '#d0a477'} strokeWidth="2.5" opacity=".8" />
    <path d="M198 411q143-6 285 0l10 18q-153 5-309 2Z" fill={dusk ? '#a98d78' : '#c1976b'} stroke={wood} strokeWidth="2.5" />
    {children}
    <path d="M184 431q153 4 309-2v5q-150 9-309 3z" fill={wood} />
  </>
}

function BenchScene({ cue, dusk = false }: ArtProps & { dusk?: boolean }) {
  return <PaperStage top={dusk ? '#626f87' : '#f2d9a8'} bottom={dusk ? '#e2aa91' : '#e3ca96'}>
    <Hills dusk={dusk} /><PathDetails dusk={dusk} />
    <Tree x={77} y={76} scale={1.27} dusk={dusk} />
    <g className="tree-canopy"><Leaves x={82} y={216} scale={.78} color={dusk ? '#939c90' : '#d7d1a1'} /></g>
    <Bench dusk={dusk}>
      <DoodleCharacter x={277} y={457} scale={1.21} pose="sit" look={cue === 'empty-seat' || cue === 'talk' ? 1 : 0} expression="calm" />
      {!dusk && <DoodleCharacter x={405} y={457} scale={1.21} person="natasha" pose="sit" look={-1} expression="smile" />}
    </Bench>
    {!dusk && cue === 'talk' && <g className="art-pop" transform="translate(359 218)">
      <path d="M-57-30q32-17 64 0v27l-23 3-13 12V1l-27-4z" fill="#f8ebc9" stroke="#ae936b" strokeWidth="2" />
      <path d="M13-5q25-13 52-1v22l-16 3-1 10-12-10-23-4Z" fill="#edd0a8" stroke="#b48b67" strokeWidth="2" />
      <path d="M-44-17h37m-30 7h23m42 12h27m-24 7h15" stroke="#a58b70" strokeWidth="2" strokeLinecap="round" />
    </g>}
    {dusk && <g opacity=".7">
      <path d="M551 382V255m-9 128h19m-20-123 6-15h8l7 15" fill="none" stroke="#6f655e" strokeWidth="3" />
      <path d="M542 259h19l-3 16h-13Z" fill="#f2d19a" stroke="#827062" strokeWidth="1.5" />
      <Spark x={562} y={269} scale={.55} color="#ffe8af" />
    </g>}
    {!dusk && <Spark x={572} y={188} scale={.64} color="#fff0c4" />}
  </PaperStage>
}

function Apology({ cue }: { cue?: Cue }) {
  const washId = useId()
  const noteOpen = cue === 'open-apology-note' || cue === 'apology-smile'
  const offeringNote = cue === 'offer-note' || noteOpen
  const lookingDown = cue === 'look-down' || cue === 'take-out-note' || (offeringNote && cue !== 'apology-smile')
  const pose = cue === 'scratch-head' ? 'scratch' : cue === 'take-out-note' ? 'retrieve-note'
    : offeringNote ? 'present-note' : 'stand'
  const expression = cue === 'apology-smile' ? 'calm' : cue === 'scratch-head' ? 'awkward' : 'thoughtful'
  const outline = '#59483D'

  return <PaperStage top="#FAF3E7" bottom="#FAF3E7" label={noteOpen ? apologyNote : undefined}>
    <defs>
      <radialGradient id={washId}>
        <stop stopColor="#E9BD83" stopOpacity=".36" />
        <stop offset=".66" stopColor="#E9BD83" stopOpacity=".18" />
        <stop offset="1" stopColor="#E9BD83" stopOpacity="0" />
      </radialGradient>
    </defs>
    <path d="M101 283c-13-97 81-173 175-182 113-17 266 6 310 105 38 89-10 213-118 222-130 23-324-4-367-145Z"
      fill={`url(#${washId})`} />
    <ellipse cx="350" cy="409" rx="104" ry="18" fill="#E9BD83" opacity=".13" />
    <DoodleCharacter x={350} y={413} scale={1.65} pose={pose} expression={expression}
      lookingDown={lookingDown} outline={outline} />
    {offeringNote && <g transform="translate(350 335) rotate(-4)" className="apology-card">
      <path d="M-158-31q158-7 312-1l4 64q-129 8-312 2Z" fill={outline} opacity=".11" transform="translate(4 5)" />
      <path d="M-158-31q158-7 312-1l4 64q-129 8-312 2Z" fill="#fff5df" stroke={outline} strokeWidth="1.65" />
      <path d="M-149-21q133-8 273-4m-271 48q141 3 291-2" fill="none" stroke="#dfc6a3" strokeWidth="1.2" />
      <path d="M126-32l29 19-1-19Z" fill="#ecd5ad" stroke="#b7916c" strokeWidth="1.05" />
      <path d="M-101-32q5-6 11-3 5 3 2 10-2 5-8 4-4-2-5-11Zm185-2q5-6 12-3 4 4 2 10-2 6-8 4-5-2-6-11Z"
        fill="#f3cca8" stroke={outline} strokeWidth="1.75" />
      {noteOpen
        ? <text x="0" y="12" textAnchor="middle" className="apology-note-text">{apologyNote}</text>
        : <path d="m-85-3 160-2m-142 12 126-1" fill="none" stroke="#dfc6a3" strokeWidth="1.25" strokeLinecap="round" />}
    </g>}
  </PaperStage>
}

function Memories() {
  return <PaperStage top="#eadac1" bottom="#d7be9c">
    <path d="M50 55q292-14 599 3l-5 374q-290 17-602 0Z" fill="#f3e6ce" stroke="#c5a987" strokeWidth="1.5" />
    <path d="M76 63q288-15 550 7l-6 341q-247 20-554 0Z" fill="none" stroke="#cfba9b" strokeWidth="1.5" strokeDasharray="4 7" />
    <g opacity=".68">
      <Leaves x={102} y={168} scale={1.25} /><Leaves x={513} y={345} scale={1.4} /><Leaves x={121} y={381} scale={.65} />
      <Spark x={576} y={131} /><Spark x={165} y={285} scale={.7} /><Spark x={519} y={236} scale={.62} />
    </g>
    <path d="M210 205q145-23 272 3m-260 54q126-20 252-4m-253 41q111-13 225 1" fill="none" stroke="#d1b895" strokeWidth="1.3" strokeDasharray="4 7" />
    <g transform="translate(311 127) rotate(-7)">
      <path d="M-40-13h76l-2 27-76 1Z" fill="#dfb78e" opacity=".7" />
      <path d="M-38-7h67m-58 5h55m-52 5h34" stroke="#bd9576" opacity=".55" />
    </g>
    <DoodleCharacter x={548} y={405} scale={.96} pose="note" expression="smile" />
    <path d="M197 393q142 25 304-3" fill="none" stroke="#b99b7b" strokeWidth="2" opacity=".54" />
  </PaperStage>
}

function StudyBook({ x, title, color, tilt }: { x: number; title: string; color: string; tilt: number }) {
  return <g transform={`translate(${x} 383) rotate(${tilt})`} stroke="#795b48" strokeWidth="1.6" strokeLinejoin="round">
    <path d="M-52-14q51-6 105-2l-3 23q-50 6-103 0Z" fill="#f5dfb9" />
    <path d="M-53-25q49-6 104-3l3 19q-52 6-107 2Z" fill={color} />
    <path d="M-50 0q47 5 97-1m-89-22-1 12" fill="none" stroke="#95725b" opacity=".58" />
    <text y="-7" textAnchor="middle" className="study-book-title" stroke="none">{title}</text>
  </g>
}

function RevisionStudy({ caption }: { caption: string | null }) {
  const glow = useId()
  const captionParts = caption?.split(', ')

  return <PaperStage top="#faf3e7" bottom="#ead3b2" label={caption ?? `Abi and ${storyConfig.friendName} studying IoT and ERM`}>
    <defs>
      <radialGradient id={glow}>
        <stop stopColor="#ffdfa3" stopOpacity=".8" />
        <stop offset="1" stopColor="#ffdfa3" stopOpacity="0" />
      </radialGradient>
    </defs>
    <ellipse cx="511" cy="198" rx="277" ry="192" fill={`url(#${glow})`} />
    <path d="M0 406q284-6 700 0v104H0Z" fill="#d9b18c" opacity=".62" />
    <path d="M0 407q339-6 700 0M0 473q324-6 700 1" fill="none" stroke="#b78e72" opacity=".46" strokeWidth="2" />
    <path d="M449 61q81-4 169 0v221H449Z" fill="#dcb891" stroke="#b89374" strokeWidth="2" />
    <path d="M462 73h143v194H462Z" fill="#f9e7b4" />
    <path d="M462 218q35-28 72-12 34 19 71-4v65H462Z" fill="#c9c59a" opacity=".61" />
    <path d="M533 73v194m-71-94h143" stroke="#c5a282" strokeWidth="5" />
    <path d="m462 229-112 113h105l150-123v-44L464 321l112-149Z" fill="#ffe4a5" opacity=".36" />
    <path d="M439 273h190v9H439Z" fill="#c7a27d" />
    <path d="M136 438q181-27 414-10 46 8 46 21-37 26-285 25-184-1-188-22 0-6 13-14Z" fill="#9f785e" opacity=".16" />
    <path d="M194 435v-99q52-12 103 0v99m100 0v-99q50-12 103 0v99" fill="none" stroke="#a77a5d" strokeWidth="8" strokeLinecap="round" opacity=".7" />
    <path d="M196 410h101m103 0h100" stroke="#9e7358" strokeWidth="8" strokeLinecap="round" />
    <DoodleCharacter x={244} y={430} scale={1.43} pose="sit" expression="calm" look={1} />
    <DoodleCharacter x={452} y={430} scale={1.43} person="natasha" pose="sit" expression="calm" look={-1} />
    <path d="M146 389l12 72m394-72-12 72" stroke="#906548" strokeWidth="10" strokeLinecap="round" />
    <path d="M142 341q198-10 416 0l47 52q-251 16-512 0Z" fill="#d5a87a" stroke="#956f51" strokeWidth="2.5" />
    <path d="M93 393q259 16 512 0v11q-260 17-512 0Z" fill="#ac7e5c" stroke="#956f51" strokeWidth="1.7" />
    <path d="M139 382q148 8 266 3m50-2 104-3M175 351q41-6 90-3m176 2q44-3 94 0" fill="none" stroke="#ae805d" opacity=".55" strokeWidth="1.25" />
    <TeaGlass x={315} y={322} scale={.33} />
    <TeaGlass x={383} y={323} scale={.33} />
    <StudyBook x={185} title="IoT" color="#b5bd9d" tilt={-7} />
    <StudyBook x={515} title="ERM" color="#e2b5a0" tilt={6} />
    <Notebook x={304} y={354} scale={1.04} turning />
    <Notebook x={405} y={361} scale={.91} />
    <path d="m274 389 35 3-4-3-29-5Zm132 0 33-6-5-2-29 4Z" fill="#ab6c45" stroke="#8a634a" strokeWidth=".9" />
    <path d="m309 392 4-1-8-2m134-6 4-1-9-1" stroke="#59483d" strokeWidth=".95" fill="none" />
    {caption && <g key={caption} className="study-caption art-pop" transform={`translate(350 ${captionParts?.length === 2 ? 111 : 105}) rotate(-3)`}>
      <path d="M-178-43q178-6 356-1l2 86q-155 8-357 2Z" fill="#896b52" opacity=".13" transform="translate(3 4)" />
      <path d="M-178-43q178-6 356-1l2 86q-155 8-357 2Z" fill="#fff4dd" stroke="#a98265" strokeWidth="1.55" />
      <path d="m-25-47 50-2 2 12-50 5Z" fill="#e4b580" opacity=".55" />
      <text x="0" y={captionParts?.length === 2 ? -3 : 11} textAnchor="middle" className="study-caption-text">
        {captionParts?.length === 2
          ? <><tspan x="0">{captionParts[0]},</tspan><tspan x="0" dy="32">{captionParts[1]}</tspan></>
          : caption}
      </text>
    </g>}
  </PaperStage>
}

function Ending({ cue, index }: ArtProps) {
  return <PaperStage top="#efcda1" bottom="#ddaa78">
    <Hills /><PathDetails />
    <Tree x={74} y={66} scale={1.05} />
    <path d="M0 435q352-28 700-6v81H0Z" fill="#c38a63" />
    <path d="M0 460q338-36 700-17m-700 45q336-31 700-19" fill="none" stroke="#a97857" opacity=".62" strokeWidth="2" />
    <path d="M151 438q16-16 48-16m323 14q26-6 62-2" fill="none" stroke="#e7ad7a" strokeWidth="2" />
    <g transform="translate(0 -20)">
      <DoodleCharacter x={264} y={441} scale={1.25} pose={cue === 'hold-note' ? 'note' : cue === 'serve' ? 'point' : 'sit'} look={cue === 'hold-note' ? 0 : 1} expression="calm" />
      {index > 0 && <g className="scene-arrival"><DoodleCharacter x={454} y={441} scale={1.25} person="natasha" pose="sit" look={-1} expression="smile" /></g>}
    </g>
    <path d="M243 423q108-18 216 0l20 35q-133 17-256 0Z" fill="#d7a170" stroke="#9d6e52" strokeWidth="2.2" />
    <path d="M224 458q132 14 255 0v10q-118 14-255 0Z" fill="#a97558" />
    <path d="M250 426q90-11 194 0l14 24q-115 13-224 0Z" fill="#e5cba0" stroke="#bf9b72" strokeWidth="1.3" />
    <TeaGlass x={324} y={402} scale={.38} detail />
    <TeaGlass x={389} y={399} scale={.38} detail />
    <Spark x={552} y={191} color="#fff0b9" /><Spark x={179} y={317} scale={.61} color="#fff0b9" />
  </PaperStage>
}

export function SceneArt({ scene, cue, index }: ArtProps & { scene: SceneId }) {
  switch (scene) {
    case 'intro': return <Intro cue={cue} index={index} />
    case 'college': return <College cue={cue} index={index} />
    case 'chyaa': return <Chyaa cue={cue} index={index} />
    case 'project': return <Project cue={cue} index={index} />
    case 'bestie': return <Bestie cue={cue} index={index} />
    case 'appreciation': return <BenchScene cue={cue} index={index} />
    case 'apology': return <Apology cue={cue} />
    case 'reflection': return <BenchScene cue={cue} index={index} dusk />
    case 'memories': return <Memories />
    case 'ending': return isStudyCue(cue) ? <RevisionStudy caption={studyCaptions[cue]} /> : <Ending cue={cue} index={index} />
  }
}
