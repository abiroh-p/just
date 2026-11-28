import { signature, storyConfig } from './config'

export const studyCaptions = {
  'study-start': null,
  'study-iot': 'IoT revision pending.',
  'study-erm': 'ERM revision pending.',
  'study-chyaa': 'Chyaa pending.',
  'study-close': 'Lots of things pending, actually.',
} as const

type StudyCue = keyof typeof studyCaptions

export type Cue = 'wave' | 'name-0' | 'name-1' | 'name-2' | 'notebook'
  | 'walk' | 'snacks' | 'teams' | 'partner' | 'sapna' | 'ridhi' | 'bestie'
  | 'talk' | 'forward' | 'empty-seat' | 'photo-2' | 'serve' | 'join' | 'hold-note'
  | 'scratch-head' | 'look-down' | 'take-out-note' | 'offer-note' | 'open-apology-note' | 'apology-smile'
  | StudyCue

export function isStudyCue(cue?: Cue): cue is StudyCue {
  return cue !== undefined && Object.hasOwn(studyCaptions, cue)
}

export type SceneId = 'intro' | 'college' | 'chyaa' | 'project' | 'bestie'
  | 'appreciation' | 'apology' | 'reflection' | 'memories' | 'ending'

export interface Beat {
  text: string
  cue?: Cue
}

export interface Scene {
  id: SceneId
  title: string
  beats: readonly Beat[]
}

const beat = (text: string, cue?: Cue): Beat => ({ text, cue })
const { friendName, narratorName, nicknames } = storyConfig
export const apologyNote = `Sorry, ${friendName}.`

export const story: readonly Scene[] = [
  {
    id: 'intro',
    title: `Heyyy ${friendName}!`,
    beats: [
      beat(`Heyyy ${friendName}!`, 'wave'),
      beat('It’s me.'),
      beat(`${narratorName}.`, 'name-0'),
      beat(`Or ${nicknames[0]}.`, 'name-1'),
      beat(`Or ${nicknames[1]}.`, 'name-2'),
      beat('Both names given by you, btw.'),
      beat('So, you’re leaving on the 29th.'),
      beat('And exams aren’t even over yet.'),
      beat('Anyway, I made you a little something.'),
    ],
  },
  {
    id: 'college',
    title: 'College days',
    beats: [
      beat('You know, I’m going to miss sitting with you in college.', 'notebook'),
      beat('It had become such a normal thing.'),
      beat('Never really thought about how much I’d miss it.'),
    ],
  },
  {
    id: 'chyaa',
    title: 'Chyaa khana jane?',
    beats: [
      beat('College over?', 'walk'),
      beat('Chyaa khana jane?'),
      beat('Ani kei khane?', 'snacks'),
      beat('I’m really going to miss this routine of ours.'),
    ],
  },
  {
    id: 'project',
    title: 'Mini-project partner',
    beats: [
      beat('Remember how randomly our mini-project team was formed?', 'teams'),
      beat('And somehow, I got you as my partner.', 'partner'),
      beat('I was actually so happy that day.'),
      beat('Glad that happened.'),
    ],
  },
  {
    id: 'bestie',
    title: 'Bestie controversy',
    beats: [
      beat('And yes, how can I forget?'),
      beat('Sapna mero bestie.', 'sapna'),
      beat('Ridhi mero bestie.', 'ridhi'),
      beat(`According to ${friendName}, apparently everyone is my bestie.`, 'bestie'),
      beat('Very unnecessary teasing, btw.', 'bestie'),
    ],
  },
  {
    id: 'appreciation',
    title: 'A little appreciation',
    beats: [
      beat('I’ve told you this before, but I’ll say it again.', 'talk'),
      beat('I really appreciate you.', 'forward'),
      beat('You’re strong, straightforward, sweet, and genuinely so much fun to be around.'),
      beat('I’m glad we have each other to talk to whenever we need help with something.', 'talk'),
    ],
  },
  {
    id: 'apology',
    title: 'Also, a little sorry',
    beats: [
      beat("Also, before you leave, there's one more thing I wanted to say.", 'scratch-head'),
      beat("I know there are things about me that you don't like.", 'look-down'),
      beat('And there might have been times when something I said or did upset you.', 'take-out-note'),
      beat(`I'm sorry for those times, ${friendName}.`, 'offer-note'),
      beat('I never meant to hurt you.', 'open-apology-note'),
      beat('Just wanted to say that.', 'apology-smile'),
    ],
  },
  {
    id: 'reflection',
    title: 'What I’ll actually miss',
    beats: [
      beat('I know we’re going to meet again.', 'empty-seat'),
      beat('That’s not what I’m sad about. I’m not saying goodbye to you.', 'empty-seat'),
      beat('I’ll just miss having you around every day.', 'forward'),
      beat('Sitting together, going for chyaa, eating something, talking about random things.'),
      beat('I’ll miss how easy it was to meet you.'),
      beat('That’s all.'),
    ],
  },
  {
    id: 'memories',
    title: 'Our memories',
    beats: [
      beat('I’m really happy we got to spend these college days together.'),
      beat('Wouldn’t mind having a few more of them, though.', 'photo-2'),
    ],
  },
  {
    id: 'ending',
    title: 'Next chyaa is pending',
    beats: [
      beat('And hey, one more thing.', 'serve'),
      beat('Just because college is ending doesn’t mean I’m only going to be your college friend.', 'join'),
      beat('I’m your friend beyond college too.'),
      beat('No matter where we are or what we’re doing in life, I’m always a message or a call away.'),
      beat('Need help with something?'),
      beat('Need someone to talk to?'),
      beat('Confused about a decision?'),
      beat('Or just want to talk about random stuff?'),
      beat('You know who to call.'),
      beat('Always count me in.', 'hold-note'),
      beat('I’ll be there whenever you need me.', 'hold-note'),
      beat('And I hope you know that.', 'hold-note'),
      beat('Anyway, enough of me being emotional.', 'study-start'),
      beat('IoT and ERM are still left.', 'study-iot'),
      beat("Can't wait to revise together when you come back for the exams.", 'study-erm'),
      beat('We still have a little more college time left.', 'study-chyaa'),
      beat("And obviously, we'll meet even after that.", 'study-close'),
      beat('Next chyaa is pending.'),
      beat('Not cancelled.'),
      beat('See you soon, bestie.'),
      beat(`— Your ${signature}`),
    ],
  },
]

export const note = {
  afterBeat: 11,
  lines: [
    'Not just your college friend.',
    'Always a call or a message away.',
    'Anytime. Anywhere.',
    'Always count me in.',
  ],
}

export const finalMessage = {
  title: 'Next chyaa is pending.',
  aside: 'Not cancelled.',
  goodbye: 'See you soon, bestie.',
  signature: `Your ${signature}`,
}
