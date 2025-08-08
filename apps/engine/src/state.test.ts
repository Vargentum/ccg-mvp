import { describe, it, expect } from 'vitest'
import { createInitialState } from './state'

/**
 * Skeleton test for initial state per core.md §5.3
 * - deterministic via seed
 * - each player has deck and initial hand (e.g., 5 cards)
 */

describe('createInitialState', () => {
  it('creates a valid initial state given a seed', () => {
    const state = createInitialState('seed-1')
    expect(state.players.length).toBe(2)
    state.players.forEach((p) => {
      expect(p.deck.length).toBeGreaterThan(0)
      expect(p.hand.length).toBeGreaterThan(0)
      // ensure deck and hand are distinct arrays, and immutability baseline
      expect(p.deck).not.toBe(p.hand)
      expect(Object.isFrozen(p)).toBe(true)
    })
    // state should be frozen too to enforce purity at boundaries
    expect(Object.isFrozen(state)).toBe(true)
  })

  it('is deterministic for same seed', () => {
    const a = createInitialState('seed-same')
    const b = createInitialState('seed-same')
    expect(a).toEqual(b)
  })
})
