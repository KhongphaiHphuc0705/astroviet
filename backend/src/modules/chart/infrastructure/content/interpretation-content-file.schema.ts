import { z } from 'zod';

export const InterpretationContentItemSchema = z
  .object({
    subjectType: z.string(),
    subjectKey: z.string(),
    bodyText: z.string().refine((s) => s.trim().length >= 1, {
      message: 'Body text must not be empty or whitespace only',
    }),
  })
  .strict();

export const InterpretationContentFileSchema = z
  .object({
    _license: z.string().trim().min(1).optional(),
    language: z.string(),
    version: z.string(),
    status: z.enum(['Draft', 'Published']),
    contentSource: z
      .enum(['HumanAuthored', 'AIGenerated', 'Hybrid'])
      .optional()
      .default('HumanAuthored'),
    items: z.array(InterpretationContentItemSchema),
  })
  .strict();

export type InterpretationContentFile = z.infer<typeof InterpretationContentFileSchema>;
export type InterpretationContentItem = z.infer<typeof InterpretationContentItemSchema>;
