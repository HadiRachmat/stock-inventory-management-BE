import { CategoryEntity } from '../entities/categories.entity.js';
import type {
  CreateCategoryProps,
  CategoryFilter,
  UpdateCategoryProps,
} from '../types/categories-domain.types.js';

export const CATEGORY_REPOSITORY = Symbol('CATEGORY_REPOSITORY');

export interface CategoryRepository {
  create(request: CreateCategoryProps): Promise<CategoryEntity>;

  findAll(filter?: CategoryFilter): Promise<CategoryEntity[]>;

  findById(id: number): Promise<CategoryEntity | null>;

  update(id: number, request: UpdateCategoryProps): Promise<CategoryEntity>;
}
