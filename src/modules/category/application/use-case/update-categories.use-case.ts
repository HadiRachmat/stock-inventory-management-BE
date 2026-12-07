import type { CategoryEntity } from '../../domain/entities/categories.entity.js';

import type {
  CategoryRepositoryDependencies,
  UpdateCategoryRequest,
} from '../types/category.application.types.js';

import { NameVo } from '../../domain/value-objects/name.vo.js';
import { DescriptionVo } from '../../domain/value-objects/description.vo.js';

import { ErrorException } from '../../../../common/exception/error-exception.js';

export const updateCategoryUseCase = ({
  categoryRepository,
}: CategoryRepositoryDependencies) => {
  return async (
    id: number,
    request: UpdateCategoryRequest,
  ): Promise<CategoryEntity> => {
    const existingCategory = await categoryRepository.findById(id);
    if (!existingCategory) {
      throw new ErrorException('Category not found', 404);
    }

    const data: Partial<{
      name: NameVo;
      description: DescriptionVo;
    }> = {};

    if (request.name) {
      data.name = NameVo.create(request.name);
    }
    if (request.description) {
      data.description = DescriptionVo.create(request.description);
    }

    const updatedCategory = await categoryRepository.update(id, data);
    return updatedCategory;
  };
};
