import {
  Body,
  Controller,
  Get,
  Post,
  HttpCode,
  HttpStatus,
  Param,
  Inject,
  Query,
  ParseIntPipe,
} from '@nestjs/common';

// REPOSITORY AND INFASTRUCTURE
import type { CategoryRepository } from '../../domain/repositories/category.repository.js';
import { CATEGORY_REPOSITORY } from '../../domain/repositories/category.repository.js';

// USE CASE OF CATEGORY
import { createCategoryUseCase } from '../../application/use-case/create-category.use-case.js';
import { findAllCategoriesUseCase } from '../../application/use-case/find-all-categories.use-case.js';
import { findByIdCategoriesUseCase } from '../../application/use-case/find-by-id-categories.use-case.js';

// VALIDATION ZOD
import { createCategorySchema } from '../http/dto/create-category.dto.js';
import { findAllCategoriesSchema } from '../http/dto/find-all-category.dto.js';

// RESPONSE MAPPERS
import {
  toCategoryResponse,
  toCategoryResponses,
} from '../http/mappers/category-response.mappers.js';

// OTHER IMPORT
import { ErrorException } from '../../../../common/exception/error-exception.js';
import { Return } from '@prisma/client/runtime/client';

@Controller('categories')
export class CategoryController {
  private readonly createCategory: ReturnType<typeof createCategoryUseCase>;
  private readonly findAllCategories: Return<typeof findAllCategoriesUseCase>;

  constructor(
    @Inject(CATEGORY_REPOSITORY)
    categoryRepository: CategoryRepository,
  ) {
    this.createCategory = createCategoryUseCase({
      categoryRepository,
    });
    this.findAllCategories = findAllCategoriesUseCase({
      categoryRepository,
    });
  }

  // CREATE NEW CATEGORY
  @Post('create')
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() body: unknown) {
    const request = createCategorySchema.safeParse(body);
    if (!request.success) {
      throw new ErrorException('Invalid request body', HttpStatus.BAD_REQUEST);
    }
    const category = await this.createCategory(request.data);
    return toCategoryResponse(category);
  }

  // FIND ALL CATEGORIES
  @Get()
  async findAll(@Query() query: unknown) {
    const result = findAllCategoriesSchema.safeParse(query);

    if (!result.success) {
      throw new ErrorException('Validation is failed', 400);
    }

    const categories = await this.findAllCategories(result.data);

    return {
      message: 'categories retrieved successfully',
      data: toCategoryResponses(categories),
    };
  }

  @Get(':id')
  async findById(@Param('id', ParseIntPipe) id: number) {}
}
