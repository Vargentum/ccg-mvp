import { createEngine } from './index'

describe('engine boot', () => {
  it('initializes with ok status', () => {
    const engine = createEngine()
    expect(engine.status).toBe('ok')
  })
})
