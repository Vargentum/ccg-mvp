export interface Engine {
  status: 'ok'
}

export function createEngine(): Engine {
  // intentionally minimal for TDD; will expand with reducers later
  return { status: 'ok' }
}
