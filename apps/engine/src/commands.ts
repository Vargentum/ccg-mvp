import { z } from 'zod'

export const PlayCardCommand = z.object({
  kind: z.literal('PLAY_CARD'),
  cardId: z.string(),
  targetId: z.string().optional(),
})
export const EndTurnCommand = z.object({
  kind: z.literal('END_TURN'),
})

export const CommandSchema = z.discriminatedUnion('kind', [PlayCardCommand, EndTurnCommand])
export type Command = z.infer<typeof CommandSchema>

export function assertCommand(cmd: unknown): asserts cmd is Command {
  const result = CommandSchema.safeParse(cmd)
  if (!result.success) {
    throw new Error('Invalid command')
  }
}
