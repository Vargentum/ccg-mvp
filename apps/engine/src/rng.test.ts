import { describe, it, expect } from 'vitest'
import { createRng } from './rng'

describe('PRNG determinism', () => {
  it('same seed -> same sequence', () => {
    const a = createRng(123)
    const b = createRng(123)
    const seqA = Array.from({ length: 5 }, () => a.next())
    const seqB = Array.from({ length: 5 }, () => b.next())
    expect(seqA).toEqual(seqB)
  })

  it('different seeds -> different sequence', () => {
    const a = createRng(123)
    const b = createRng(456)
    const seqA = Array.from({ length: 5 }, () => a.next())
    const seqB = Array.from({ length: 5 }, () => b.next())
    expect(seqA).not.toEqual(seqB)
  })

  it('provides integer helper', () => {
    const r = createRng(999)
    const values = Array.from({ length: 3 }, () => r.nextInt(10))
    values.forEach((v) => {
      expect(Number.isInteger(v)).toBe(true)
      expect(v).toBeGreaterThanOrEqual(0)
      expect(v).toBeLessThan(10)
    })
  })
})
