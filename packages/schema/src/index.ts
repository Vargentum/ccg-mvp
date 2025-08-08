import { z } from 'zod'

// Base enums from core.md §5.1 and §5.2
export const Faction = z.enum(['white', 'green', 'blue', 'red', 'black', 'neutral'])
export const Rarity = z.enum(['common', 'uncommon', 'rare', 'legendary'])

// Keyword registry (enum) per core.md §5.2
export const Keyword = {
  Taunt: 'taunt',
  Rush: 'rush',
} as const
export const KeywordSchema = z.enum([Keyword.Taunt, Keyword.Rush])

// Card schema per core.md §5.1
export const CardSchema = z.object({
  id: z.string(),
  name: z.string(),
  cost: z.number().int().nonnegative(),
  type: z.enum(['unit', 'spell', 'artifact', 'hero']),
  attack: z.number().int().optional(),
  health: z.number().int().optional(),
  text: z.string(),
  reminder: z.string().optional(),
  keywords: z.array(KeywordSchema).optional(),
  faction: Faction,
  rarity: Rarity,
})
export type Card = z.infer<typeof CardSchema>

// Deck schema (constraints inspired by core.md §3.4 and rules in .cursorrules §10.3)
export const DECK_MIN_SIZE = 30
export const DECK_MAX_SIZE = 60
export const RARITY_DUP_LIMITS: Readonly<Record<z.infer<typeof Rarity>, number>> = {
  common: 4,
  uncommon: 3,
  rare: 2,
  legendary: 1,
} as const

export const DeckSchema = z
  .object({
    name: z.string().default('Deck'),
    cards: z.array(CardSchema),
  })
  .superRefine((deck, ctx) => {
    // Size constraints
    if (deck.cards.length < DECK_MIN_SIZE) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: `Deck has too few cards: ${deck.cards.length} < ${DECK_MIN_SIZE}`,
        path: ['cards'],
      })
    }
    if (deck.cards.length > DECK_MAX_SIZE) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: `Deck has too many cards: ${deck.cards.length} > ${DECK_MAX_SIZE}`,
        path: ['cards'],
      })
    }

    // Duplicate limits per rarity (by card id)
    const idToCount: Record<string, number> = {}
    const idToRarity: Record<string, z.infer<typeof Rarity>> = {}
    for (const c of deck.cards) {
      idToCount[c.id] = (idToCount[c.id] ?? 0) + 1
      if (!idToRarity[c.id]) idToRarity[c.id] = c.rarity
    }
    for (const [id, count] of Object.entries(idToCount)) {
      const rarity = idToRarity[id]
      const limit = RARITY_DUP_LIMITS[rarity]
      if (count > limit) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: `Too many copies of card '${id}' for rarity '${rarity}': ${count} > ${limit}`,
          path: ['cards'],
        })
      }
    }
  })
export type Deck = z.infer<typeof DeckSchema>

// Command and Replay schemas per core.md §5.3
export const PlayCardCommandSchema = z.object({
  kind: z.literal('PLAY_CARD'),
  cardId: z.string(),
  targetId: z.string().optional(),
})
export const AttackCommandSchema = z.object({
  kind: z.literal('ATTACK'),
  attackerId: z.string(),
  defenderId: z.string(),
})
export const EndTurnCommandSchema = z.object({
  kind: z.literal('END_TURN'),
})
export const CommandSchema = z.discriminatedUnion('kind', [
  PlayCardCommandSchema,
  AttackCommandSchema,
  EndTurnCommandSchema,
])
export type Command = z.infer<typeof CommandSchema>

export const ReplaySchema = z.object({
  seed: z.string().min(1),
  commands: z.array(CommandSchema),
})
export type Replay = z.infer<typeof ReplaySchema>

// Factories (test helpers)
export function CardFactory(overrides?: Partial<Card>): Card {
  const base: Card = {
    id: 'card-001',
    name: 'Test Unit',
    cost: 1,
    type: 'unit',
    attack: 1,
    health: 1,
    text: 'A simple test card',
    keywords: [Keyword.Taunt],
    faction: 'neutral',
    rarity: 'common',
  }
  return { ...base, ...(overrides ?? {}) }
}

export function DeckFactory({
  size = 30,
  card,
  copies = 0,
  name = 'Test Deck',
}: {
  size?: number
  card?: Card
  copies?: number
  name?: string
} = {}): Deck {
  const cards: Card[] = []
  // Push duplicates of a given card to test rarity limits
  if (card && copies > 0) {
    for (let i = 0; i < copies; i += 1) {
      cards.push({ ...card })
    }
  }
  // Fill the rest with unique placeholder cards
  let counter = 0
  while (cards.length < size) {
    counter += 1
    cards.push(
      CardFactory({ id: `gen-${counter}`, name: `Gen ${counter}`, rarity: 'common' }),
    )
  }
  return { name, cards }
}

export function CommandFactory(overrides?: Partial<Command>): Command {
  const baseEnd: Command = { kind: 'END_TURN' }
  if (!overrides || !('kind' in overrides)) return baseEnd

  switch (overrides.kind) {
    case 'PLAY_CARD':
      return {
        kind: 'PLAY_CARD',
        cardId: 'card-001',
        targetId: undefined,
        ...(overrides as Partial<z.infer<typeof PlayCardCommandSchema>>),
      } as Command
    case 'ATTACK':
      return {
        kind: 'ATTACK',
        attackerId: 'attacker-001',
        defenderId: 'defender-001',
        ...(overrides as Partial<z.infer<typeof AttackCommandSchema>>),
      } as Command
    case 'END_TURN':
    default:
      return baseEnd
  }
}

export function ReplayFactory({
  seed = 'seed-1',
  commands = [CommandFactory({ kind: 'END_TURN' })],
}: {
  seed?: string
  commands?: Command[]
} = {}): Replay {
  return { seed, commands }
}
