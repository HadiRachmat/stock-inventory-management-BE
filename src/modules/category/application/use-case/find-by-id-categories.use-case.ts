import { CategoryEntity } from '../../domain/entities/categories.entity.js';
import { CategoryRepositoryDependencies } from '../types/category.application.types.js';

import { ErrorException } from '../../../../common/exception/error-exception.js';

export const findByIdCategoriesUseCase = ({
  categoryRepository,
}: CategoryRepositoryDependencies) => {
  return async (id: number): Promise<CategoryEntity> => {
    const category = await categoryRepository.findById(id);

    if (!category) {
      throw new ErrorException('category product isn`t fount', 400);
    }

    return category;
  };
};
