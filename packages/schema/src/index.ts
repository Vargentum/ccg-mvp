import { z } from 'zod'

export const Faction = z.enum(['white','green','blue','red','black','neutral'])
export const Rarity = z.enum(['common','uncommon','rare','legendary'])

export const CardSchema = z.object({
  id: z.string(),
  name: z.string(),
  cost: z.number().int().nonnegative(),
  type: z.enum(['unit','spell','artifact','hero']),
  attack: z.number().int().optional(),
  health: z.number().int().optional(),
  text: z.string(),
  reminder: z.string().optional(),
  keywords: z.array(z.string()).optional(),
  faction: Faction,
  rarity: Rarity,
})

export type Card = z.infer<typeof CardSchema>
