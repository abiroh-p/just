import { useReducer } from 'react'
import { note, story } from '../data/story'

type Screen = 'cover' | 'dialogue' | 'note' | 'end'

export interface StoryPosition {
  screen: Screen
  scene: number
  beat: number
  revealed: boolean
  revision: number
}

type Action = { type: 'open' | 'next'; instant: boolean }
  | { type: 'back' | 'replay' }
  | { type: 'reveal'; revision: number }

const lastScene = story.length - 1
const cover: StoryPosition = { screen: 'cover', scene: 0, beat: 0, revealed: true, revision: 0 }

function move(state: StoryPosition, screen: Screen, scene: number, beat: number, revealed = true): StoryPosition {
  return { screen, scene, beat, revealed, revision: state.revision + 1 }
}

function navigate(state: StoryPosition, action: Action): StoryPosition {
  switch (action.type) {
    case 'replay':
      return move(state, 'cover', 0, 0)
    case 'open':
      return state.screen === 'cover' ? move(state, 'dialogue', 0, 0, action.instant) : state
    case 'reveal':
      return action.revision === state.revision ? { ...state, revealed: true } : state
    case 'back':
      if (state.screen === 'cover') return state
      if (state.screen === 'end') return move(state, 'dialogue', lastScene, story[lastScene].beats.length - 1)
      if (state.screen === 'note') return move(state, 'dialogue', lastScene, note.afterBeat)
      if (state.scene === lastScene && state.beat === note.afterBeat + 1) {
        return move(state, 'note', lastScene, note.afterBeat)
      }
      if (state.beat > 0) return move(state, 'dialogue', state.scene, state.beat - 1)
      if (state.scene === 0) return move(state, 'cover', 0, 0)
      return move(state, 'dialogue', state.scene - 1, story[state.scene - 1].beats.length - 1)
    case 'next':
      if (state.screen === 'cover' || state.screen === 'end') return state
      if (state.screen === 'note') return move(state, 'dialogue', lastScene, state.beat + 1, action.instant)
      if (!state.revealed && !action.instant) return { ...state, revealed: true }
      if (state.scene === lastScene && state.beat === note.afterBeat) {
        return move(state, 'note', lastScene, state.beat)
      }
      if (state.beat + 1 < story[state.scene].beats.length) {
        return move(state, 'dialogue', state.scene, state.beat + 1, action.instant)
      }
      if (state.scene < lastScene) return move(state, 'dialogue', state.scene + 1, 0, action.instant)
      return move(state, 'end', lastScene, state.beat)
  }
}

export function useStoryNavigation() {
  return useReducer(navigate, cover)
}
