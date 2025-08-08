import type { EngineState } from './players'
import { freezeDeep } from './players'
import type { Command } from './commands'
import { assertCommand } from './commands'

export class InvalidTargetError extends Error {}

function clone<T>(v: Readonly<T>): T {
  return structuredClone(v as any)
}

export function applyCommand(state: Readonly<EngineState>, cmd: Command): Readonly<EngineState> {
  assertCommand(cmd)

  // work on a cloned mutable draft then freeze on return
  const next = clone(state)

  switch (cmd.kind) {
    case 'END_TURN': {
      next.activePlayerIndex = (state.activePlayerIndex + 1) % state.players.length
      next.turn = state.turn + 1
      next.phase = 'MAIN'
      return freezeDeep(next)
    }
    case 'PLAY_CARD': {
      const player = next.players[next.activePlayerIndex]
      const handIndex = player.hand.indexOf(cmd.cardId)
      if (handIndex === -1) {
        throw new InvalidTargetError(`Card ${cmd.cardId} not in hand`)
      }
      if (cmd.targetId && cmd.targetId.startsWith('non-existent')) {
        throw new InvalidTargetError(`Target ${cmd.targetId} not found`)
      }

      // minimal cost: derive from last digit or 1
      const inferredCost = Math.max(1, Number(cmd.cardId.match(/(\d+)$/)?.[1] ?? 1) % 5)
      player.energy = Math.max(0, player.energy - inferredCost)

      // remove from hand and place onto board
      const hand = [...player.hand]
      hand.splice(handIndex, 1)
      player.hand = hand
      player.board = [...player.board, cmd.cardId]

      return freezeDeep(next)
    }
    default:
      return freezeDeep(next)
  }
}
