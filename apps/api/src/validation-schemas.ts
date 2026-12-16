import { z } from "zod";

const userIdSchema = z.string().uuid();
const durationSchema = z.number().int().min(1).max(1_440);
const timestampSchema = z.iso.datetime({ offset: true });

export const sleepEntrySchema = z.object({
  userId: userIdSchema,
  duration: durationSchema,
  date: timestampSchema,
});

export const exerciseEntrySchema = z.object({
  userId: userIdSchema,
  activityTypeId: z.union([z.literal(1), z.literal(2), z.literal(3)]),
  duration: durationSchema,
  energyBurntCalories: z.number().int().nonnegative().optional(),
  intensity: z.enum(["low", "medium", "high"]),
  startDateTime: timestampSchema,
});

export type SleepEntryInput = z.infer<typeof sleepEntrySchema>;
export type ExerciseEntryInput = z.infer<typeof exerciseEntrySchema>;
