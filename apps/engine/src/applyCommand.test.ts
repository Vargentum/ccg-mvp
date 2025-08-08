import { describe, it, expect } from 'vitest'
import { createInitialState } from './state'
import { applyCommand, InvalidTargetError } from './applyCommand'
import type { Command } from './commands'

function getPlayableCardId(state: ReturnType<typeof createInitialState>): string {
  const active = state.players[state.activePlayerIndex]
  return active.hand[0]
}

describe('applyCommand', () => {
  it('END_TURN switches active player & advances phase', () => {
    const s1 = createInitialState('seed-1')
    expect(s1.activePlayerIndex).toBe(0)
    const s2 = applyCommand(s1, { kind: 'END_TURN' } satisfies Command)
    expect(s2.activePlayerIndex).toBe(1)
    expect(s2.turn).toBe(s1.turn + 1)
    expect(s2.phase).toBe('MAIN')
  })

  it('PLAY_CARD removes from hand, pays cost, places in zone', () => {
    const s1 = createInitialState('seed-2')
    const cardId = getPlayableCardId(s1)
    const p1 = s1.players[s1.activePlayerIndex]
    const handBefore = p1.hand.length
    const boardBefore = p1.board.length
    const energyBefore = p1.energy

    const s2 = applyCommand(s1, { kind: 'PLAY_CARD', cardId } satisfies Command)
    const p2 = s2.players[s2.activePlayerIndex]

    expect(p2.hand.length).toBe(handBefore - 1)
    expect(p2.board.length).toBe(boardBefore + 1)
    expect(p2.energy).toBeLessThan(energyBefore)
    expect(p2.board.includes(cardId)).toBe(true)
  })

  it('Invalid target → reducer throws a typed error', () => {
    const s1 = createInitialState('seed-3')
    expect(() => applyCommand(s1, { kind: 'PLAY_CARD', cardId: s1.players[0].hand[0], targetId: 'non-existent' } satisfies Command)).toThrow(InvalidTargetError)
  })
})
