export interface PlayerState {
  id: string
  deck: ReadonlyArray<string>
  hand: ReadonlyArray<string>
}

export interface EngineState {
  seed: string
  players: ReadonlyArray<PlayerState>
  turn: number
}

export function freezeDeep<T>(value: T): Readonly<T> {
  if (value !== null && typeof value === 'object') {
    Object.freeze(value as any)
    for (const key of Object.keys(value as any)) {
      const v = (value as any)[key]
      freezeDeep(v)
    }
  }
  return value as Readonly<T>
}
