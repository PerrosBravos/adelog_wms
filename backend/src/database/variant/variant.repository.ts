import { Model } from 'mongoose';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Variant, VariantDocument } from './variant.model';
import { EntityRepository } from '../generic/base.generic';
import { PaginationInterface } from '../generic/pagination-dto.generic';
import { UpsertVariantInput } from './dtos/upsert-variant.dto';

@Injectable()
export class VariantRepository extends EntityRepository<VariantDocument> {
  constructor(
    @InjectModel(Variant.name) private variantModel: Model<VariantDocument>,
  ) {
    super(variantModel);
  }

  async getVariants(inputPagination: PaginationInterface) {
    const variants = await this.getAllPaginated(inputPagination);
    return variants;
  }
  async getAllVariants() {
    const variants = await this.variantModel.find({ deleted: false });
    return variants;
  }
  async upsertVariant(variantInput: UpsertVariantInput) {
    const variantUpsert = await this.variantModel.updateOne(
      {
        externalVariantId: variantInput.externalVariantId,
        deleted: false,
      },
      {
        $set: {
          ...variantInput,
        },
      },
      {
        upsert: true,
      },
    );
    return variantUpsert;
  }
  async upsertVariantBySku(variantInput: UpsertVariantInput) {
    const variantUpsert = await this.variantModel.updateOne(
      {
        code: variantInput.code,
        deleted: false,
      },
      {
        $set: {
          ...variantInput,
        },
      },
      {
        upsert: true,
      },
    );
    return variantUpsert;
  }
  async getVariantByArgs(args: object) {
    const variant = await this.findOne({
      ...args,
      deleted: false,
    });
    return variant || null;
  }
  async getVariantsByArgs(args: object) {
    const variants = await this.find({
      ...args,
      deleted: false,
    });
    return variants;
  }

  async updateVariant(id: string, updateData: Partial<Variant>) {
    const updatedVariant = await this.variantModel.findByIdAndUpdate(
      id,
      {
        ...updateData,
        updatedAt: new Date(),
      },
      { new: true },
    );
    return updatedVariant;
  }

  async updateVariantsByCategory(
    oldCategoryName: string,
    newCategoryName: string,
  ) {
    const result = await this.variantModel.updateMany(
      { category: oldCategoryName, deleted: false },
      {
        $set: {
          category: newCategoryName,
          updatedAt: new Date(),
        },
      },
    );
    return result;
  }

  async setVariantsCategoryToNull(categoryName: string) {
    const result = await this.variantModel.updateMany(
      { category: categoryName, deleted: false },
      {
        $set: {
          category: null,
          updatedAt: new Date(),
        },
      },
    );
    return result;
  }
}
