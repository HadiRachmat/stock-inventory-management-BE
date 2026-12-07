import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../infrastructure/database/prisma.service.js';
import { CategoryRepository } from '../../domain/repositories/category.repository.js';
import type {
  CreateCategoryProps,
  CategoryFilter,
  UpdateCategoryProps,
} from '../../domain/types/categories-domain.types.js';
import type { CategoryEntity } from '../../domain/entities/categories.entity.js';
import {
  toCategoryEntity,
  toCategoryEntities,
} from '../mappers/category.persistance-mappers.js';
import { Category } from '../../../../../generated/prisma/browser.js';

@Injectable()
export class PrismaCategoryRepository implements CategoryRepository {
  constructor(private readonly prisma: PrismaService) {}
  async create(request: CreateCategoryProps): Promise<CategoryEntity> {
    const category = await this.prisma.category.create({
      data: {
        name: request.name.getValue(),
        description: request.description.getValue(),
      },
    });
    return toCategoryEntity(category);
  }

  async findAll(filter?: CategoryFilter): Promise<CategoryEntity[]> {
    const request = await this.prisma.category.findMany({
      where: {
        ...(filter?.name && { name: { contains: filter.name.getValue() } }),
        ...(filter?.description && {
          description: { contains: filter.description.getValue() },
        }),
      },
    });

    return toCategoryEntities(request);
  }

  async findById(id: number): Promise<CategoryEntity | null> {
    const request = await this.prisma.category.findUnique({
      where: {
        id,
      },
    });
    return request ? toCategoryEntity(request) : null;
  }

  async update(
    id: number,
    request: UpdateCategoryProps,
  ): Promise<CategoryEntity> {
    const updatedCategory = await this.prisma.category.update({
      where: { id },
      data: {
        ...(request.name && { name: request.name.getValue() }),
        ...(request.description && {
          description: request.description.getValue(),
        }),
      },
    });
    return toCategoryEntity(updatedCategory);
  }
}
