import { describe, it, expect } from 'vitest'
import { ReplaySchema, Command, ReplayFactory, CommandFactory } from './index'

describe('ReplaySchema', () => {
  it('requires array of commands and seed presence', () => {
    const cmd: Command = CommandFactory({ kind: 'END_TURN' })
    const replay = ReplayFactory({ commands: [cmd] })
    expect(() => ReplaySchema.parse(replay)).not.toThrow()

    const missingSeed = { ...replay, seed: undefined as any }
    expect(() => ReplaySchema.parse(missingSeed)).toThrow()
  })
})
