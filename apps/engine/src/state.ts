import { createRng } from './rng'
import { EngineState, PlayerState, freezeDeep } from './players'

const STARTING_HAND = 5
const DECK_SIZE = 30

function generateShuffledIds(seed: string, playerIndex: number): string[] {
  const rng = createRng(`${seed}:${playerIndex}`)
  const ids = Array.from({ length: DECK_SIZE }, (_, i) => `c${playerIndex}-${i + 1}`)
  for (let i = ids.length - 1; i > 0; i--) {
    const j = Math.floor(rng.next() * (i + 1))
    ;[ids[i], ids[j]] = [ids[j], ids[i]]
  }
  return ids
}

export function createInitialState(seed: string): Readonly<EngineState> {
  const p0Deck = generateShuffledIds(seed, 0)
  const p1Deck = generateShuffledIds(seed, 1)

  const p0: PlayerState = {
    id: 'P1',
    hand: p0Deck.slice(0, STARTING_HAND),
    deck: p0Deck.slice(STARTING_HAND),
    board: [],
    energy: 3,
  }
  const p1: PlayerState = {
    id: 'P2',
    hand: p1Deck.slice(0, STARTING_HAND),
    deck: p1Deck.slice(STARTING_HAND),
    board: [],
    energy: 3,
  }

  const state: EngineState = {
    seed,
    players: [p0, p1],
    turn: 1,
    activePlayerIndex: 0,
    phase: 'MAIN',
  }

  return freezeDeep(state)
}
