import { Injectable } from '@nestjs/common';
import { CategoryRepository } from 'src/database/category/category.repository';
import { VariantRepository } from 'src/database/variant/variant.repository';
import { CreateCategoryInput } from './dto/create-category.input';
import { UpdateCategoryInput } from './dto/update-category.input';
import { PaginationInterface } from 'src/database/generic/pagination-dto.generic';

@Injectable()
export class CategoriesService {
  constructor(
    private readonly categoryRepository: CategoryRepository,
    private readonly variantRepository: VariantRepository,
  ) {}

  async getCategories(inputPagination: any) {
    try {
      // Convert filter string to object if needed
      const paginationInterface: PaginationInterface = {
        page: inputPagination.page || 1,
        rows: inputPagination.rows || 10,
        filter: inputPagination.filter
          ? { name: { $regex: inputPagination.filter, $options: 'i' } }
          : {},
        sortBy: inputPagination.sortBy || '-createdAt',
        sortOrder: inputPagination.sortOrder || 1,
      };

      const result =
        await this.categoryRepository.getCategories(paginationInterface);
      return {
        success: true,
        message: 'Categories retrieved successfully',
        data: result.data,
        currentPage: result.currentPage,
        totalPages: result.totalPages,
        rows: result.rows,
        total: result.totalRecords,
      };
    } catch (error) {
      return {
        success: false,
        message: 'Error retrieving categories',
        data: [],
        currentPage: 1,
        totalPages: 0,
        rows: 0,
        total: 0,
      };
    }
  }

  async getAllCategories() {
    try {
      const categories = await this.categoryRepository.getAllCategories();
      return {
        success: true,
        message: 'Categories retrieved successfully',
        data: categories,
      };
    } catch (error) {
      return {
        success: false,
        message: 'Error retrieving categories',
        data: [],
      };
    }
  }

  async getCategoryById(id: string) {
    try {
      const category = await this.categoryRepository.getCategoryById(id);
      if (!category) {
        return {
          success: false,
          message: 'Category not found',
          data: null,
        };
      }
      return {
        success: true,
        message: 'Category retrieved successfully',
        data: category,
      };
    } catch (error) {
      return {
        success: false,
        message: 'Error retrieving category',
        data: null,
      };
    }
  }

  async createCategory(createCategoryInput: CreateCategoryInput) {
    try {
      const normalizedName = createCategoryInput.name.trim().toLowerCase();

      // Verificar si ya existe una categoría con ese nombre
      const existingCategory =
        await this.categoryRepository.getCategoryByName(normalizedName);
      if (existingCategory) {
        return {
          success: false,
          message: 'Ya existe una categoría con ese nombre',
          data: null,
        };
      }

      const category = await this.categoryRepository.createCategory({
        name: normalizedName,
      });
      return {
        success: true,
        message: 'Categoría creada exitosamente',
        data: category,
      };
    } catch (error) {
      return {
        success: false,
        message: 'Error al crear la categoría',
        data: null,
      };
    }
  }

  async updateCategory(id: string, updateCategoryInput: UpdateCategoryInput) {
    try {
      const normalizedName = updateCategoryInput.name.trim().toLowerCase();

      // Obtener la categoría actual para comparar el nombre
      const currentCategory = await this.categoryRepository.getCategoryById(id);
      if (!currentCategory) {
        return {
          success: false,
          message: 'Categoría no encontrada',
          data: null,
        };
      }

      // Verificar si ya existe otra categoría con ese nombre (excluyendo la actual)
      const existingCategory =
        await this.categoryRepository.getCategoryByNameExcludingId(
          normalizedName,
          id,
        );
      if (existingCategory) {
        return {
          success: false,
          message: 'Ya existe otra categoría con ese nombre',
          data: null,
        };
      }

      // Si el nombre cambió, actualizar las variantes
      if (currentCategory.name !== normalizedName) {
        await this.variantRepository.updateVariantsByCategory(
          currentCategory.name,
          normalizedName,
        );
      }

      const category = await this.categoryRepository.updateCategory(id, {
        name: normalizedName,
      });

      return {
        success: true,
        message: 'Categoría actualizada exitosamente',
        data: category,
      };
    } catch (error) {
      return {
        success: false,
        message: 'Error al actualizar la categoría',
        data: null,
      };
    }
  }

  async deleteCategory(id: string) {
    try {
      // Obtener la categoría antes de eliminarla para actualizar las variantes
      const category = await this.categoryRepository.getCategoryById(id);
      if (!category) {
        return {
          success: false,
          message: 'Categoría no encontrada',
          data: null,
        };
      }

      // Poner en null las variantes que tienen esta categoría
      await this.variantRepository.setVariantsCategoryToNull(category.name);

      // Eliminar la categoría
      const deletedCategory = await this.categoryRepository.deleteCategory(id);

      return {
        success: true,
        message: 'Categoría eliminada exitosamente',
        data: deletedCategory,
      };
    } catch (error) {
      return {
        success: false,
        message: 'Error al eliminar la categoría',
        data: null,
      };
    }
  }
}
