import { CategoryEntity } from '../../domain/entities/categories.entity.js';
import { NameVo } from '../../domain/value-objects/name.vo.js';
import { DescriptionVo } from '../../domain/value-objects/description.vo.js';

import type { Prisma } from '../../../../../generated/prisma/client.js';

type CategoryRecord = Prisma.CategoryGetPayload<{}>;

export const toCategoryEntity = (record: CategoryRecord): CategoryEntity => {
  return CategoryEntity.reconstitute({
    id: record.id,
    name: NameVo.create(record.name),
    description: DescriptionVo.create(record.description),
    createdAt: record.createdAt,
    updatedAt: record.updatedAt,
  });
};

export const toCategoryEntities = (
  record: CategoryRecord[],
): CategoryEntity[] => {
  return record.map(toCategoryEntity);
};
