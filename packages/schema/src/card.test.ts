import { describe, it, expect } from 'vitest'
import { CardSchema, Keyword, CardFactory } from './index'

describe('CardSchema', () => {
  it('accepts a valid card', () => {
    const card = CardFactory()
    expect(() => CardSchema.parse(card)).not.toThrow()
  })

  it('rejects negative cost', () => {
    const card = CardFactory({ cost: -1 })
    expect(() => CardSchema.parse(card)).toThrow()
  })

  it('rejects invalid type', () => {
    const bad: any = CardFactory({ type: 'invalid' })
    expect(() => CardSchema.parse(bad)).toThrow()
  })

  it('enforces keywords enum', () => {
    const ok = CardFactory({ keywords: [Keyword.Taunt, Keyword.Rush] })
    expect(() => CardSchema.parse(ok)).not.toThrow()

    const bad = CardFactory({ keywords: ['made-up' as any] })
    expect(() => CardSchema.parse(bad)).toThrow()
  })
})
