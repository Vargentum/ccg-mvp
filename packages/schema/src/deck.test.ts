import { describe, it, expect } from 'vitest'
import { DeckSchema, CardFactory, DeckFactory } from './index'

describe('DeckSchema', () => {
  it('enforces min/max size', () => {
    const small = DeckFactory({ size: 1 })
    expect(() => DeckSchema.parse(small)).toThrow()

    const large = DeckFactory({ size: 200 })
    expect(() => DeckSchema.parse(large)).toThrow()
  })

  it('enforces per-rarity duplicate limits', () => {
    const base = CardFactory({ rarity: 'common' })
    const tooManyCommons = DeckFactory({ size: 40, card: base, copies: 10 })
    expect(() => DeckSchema.parse(tooManyCommons)).toThrow()
  })
})
