export interface Rng {
  // Next float in [0,1)
  next(): number
  // Integer in [0, max)
  nextInt(maxExclusive: number): number
}

// mulberry32: small fast PRNG suitable for deterministic simulations
// https://stackoverflow.com/a/47593316
export function createRng(seed: number | string): Rng {
  let t = typeof seed === 'number' ? seed >>> 0 : hashString(seed)
  return {
    next() {
      t += 0x6d2b79f5
      let r = Math.imul(t ^ (t >>> 15), 1 | t)
      r ^= r + Math.imul(r ^ (r >>> 7), 61 | r)
      return ((r ^ (r >>> 14)) >>> 0) / 4294967296
    },
    nextInt(maxExclusive: number) {
      if (!(maxExclusive > 0)) throw new Error('maxExclusive must be > 0')
      return Math.floor(this.next() * maxExclusive)
    },
  }
}

function hashString(str: string): number {
  let h = 2166136261 >>> 0
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}
