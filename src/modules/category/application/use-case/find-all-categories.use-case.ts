import type { CategoryEntity } from '../../domain/entities/categories.entity.js';
import type { CategoryRepository } from '../../domain/repositories/category.repository.js';
import type { CategoryFilter } from '../../domain/types/categories-domain.types.js';

export const findAllCategoriesUseCase = ({
  categoryRepository,
}: {
  categoryRepository: CategoryRepository;
}) => {
  return async (filter?: CategoryFilter): Promise<CategoryEntity[]> => {
    return categoryRepository.findAll(filter);
  };
};
