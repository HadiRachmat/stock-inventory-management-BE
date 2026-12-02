import { z } from 'zod';
import { NameVo } from '../../../domain/value-objects/name.vo.js';
import { DescriptionVo } from '../../../domain/value-objects/description.vo.js';

export const findAllCategoriesSchema = z.object({
  name: z
    .string()
    .min(10)
    .max(255)
    .optional()
    .transform((value) => {
      if (value === undefined) return undefined;
      return NameVo.create(value);
    }),
  description: z
    .string()
    .min(10)
    .max(255)
    .optional()
    .transform((value) => {
      if (value === undefined) return undefined;
      return DescriptionVo.create(value);
    }),
});
