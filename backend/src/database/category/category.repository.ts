import { Model } from 'mongoose';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Category, CategoryDocument } from './category.model';
import { EntityRepository } from '../generic/base.generic';
import { PaginationInterface } from '../generic/pagination-dto.generic';

@Injectable()
export class CategoryRepository extends EntityRepository<CategoryDocument> {
  constructor(
    @InjectModel(Category.name) private categoryModel: Model<CategoryDocument>,
  ) {
    super(categoryModel);
  }

  async getCategories(inputPagination: PaginationInterface) {
    const categories = await this.getAllPaginated(inputPagination);
    return categories;
  }

  async getAllCategories() {
    const categories = await this.categoryModel.find({ deleted: false });
    return categories;
  }

  async getCategoryById(id: string) {
    const category = await this.findOne({ _id: id, deleted: false });
    return category;
  }

  async createCategory(categoryData: Partial<Category>) {
    const category = new this.categoryModel(categoryData);
    return await category.save();
  }

  async updateCategory(id: string, updateData: Partial<Category>) {
    const updatedCategory = await this.categoryModel.findByIdAndUpdate(
      id,
      {
        ...updateData,
        updatedAt: new Date(),
      },
      { new: true },
    );
    return updatedCategory;
  }

  async deleteCategory(id: string) {
    const deletedCategory = await this.categoryModel.findByIdAndUpdate(
      id,
      {
        deleted: true,
        deletedAt: new Date(),
        updatedAt: new Date(),
      },
      { new: true },
    );
    return deletedCategory;
  }

  async getCategoryByName(name: string) {
    const category = await this.categoryModel.findOne({
      name: name.toLowerCase().trim(),
      deleted: false,
    });
    return category;
  }

  async getCategoryByNameExcludingId(name: string, excludeId: string) {
    const category = await this.categoryModel.findOne({
      name: name.toLowerCase().trim(),
      deleted: false,
      _id: { $ne: excludeId },
    });
    return category;
  }
}
