import {
  ClientSession,
  Document,
  FilterQuery,
  Model,
  UpdateQuery,
} from 'mongoose';
import { PaginationInterface } from './pagination-dto.generic';
import { SortOrderEnum } from 'src/common/enums';
export abstract class EntityRepository<T extends Document> {
  constructor(protected readonly entityModel: Model<T>) {}

  protected async findOne(
    entityFilterQuery: FilterQuery<T>,
    projection?: Record<string, any>,
    session?: ClientSession,
  ): Promise<T | null> {
    return this.entityModel.findOne(
      entityFilterQuery,
      {
        ...projection,
      },
      session ? { session } : {},
    );
  }

  protected async find(entityFilterQuery: FilterQuery<T>): Promise<T[] | null> {
    return this.entityModel.find(entityFilterQuery);
  }

  protected async findOneAndUpdate(
    entityFilterQuery: FilterQuery<T>,
    updateEntityData: UpdateQuery<any>,
  ): Promise<T | null> {
    return this.entityModel.findOneAndUpdate(
      entityFilterQuery,
      updateEntityData,
      {
        new: true,
        returnOriginal: false,
      },
    );
  }

  protected async deleteMany(
    entityFilterQuery: FilterQuery<T>,
  ): Promise<boolean> {
    const deleteResult = await this.entityModel.deleteMany(entityFilterQuery);
    return deleteResult.deletedCount >= 1;
  }

  protected async findPaginated(
    args: FilterQuery<T>,
    sort = 'id',
    skip = 0,
    limit = 10,
  ) {
    return this.entityModel.find(args).sort(sort).limit(limit).skip(skip);
  }
  protected async count(args: FilterQuery<T>, isSort: string) {
    return isSort
      ? this.entityModel.countDocuments(args).sort(isSort)
      : this.entityModel.countDocuments(args);
  }

  protected async getAllPaginated({
    page = 1,
    rows = 10,
    filter = {},
    sortBy = '-createdAt',
    sortOrder = SortOrderEnum.ASC,
  }: PaginationInterface) {
    const argsFind = {
      ...filter,
      deleted: false,
    };
    const sortString = sortOrder === SortOrderEnum.ASC ? sortBy : `-${sortBy}`;
    const totalDocs = await this.count(argsFind, sortString);
    const totalPages = Math.ceil(totalDocs / rows);
    if (totalPages === 0) {
      return {
        data: [],
        totalRecords: totalDocs,
        totalPages,
        rows,
        currentPage: page,
      };
    }
    if (page > totalPages) {
      return {
        data: [],
        totalRecords: totalDocs,
        totalPages,
        rows,
        currentPage: page,
      };
    }
    if (page === 1) {
      const docs = await this.findPaginated(argsFind, sortString, 0, rows);
      return {
        data: docs,
        totalRecords: totalDocs,
        totalPages,
        rows,
        currentPage: page,
      };
    }
    const skip = (page - 1) * rows;
    const docs = await this.findPaginated(argsFind, sortString, skip, rows);
    return {
      data: docs,
      totalRecords: totalDocs,
      totalPages,
      rows,
      currentPage: page,
    };
  }
  async deleteAllDocuments(session?: ClientSession): Promise<any> {
    const deleteResult = await this.entityModel.deleteMany(
      {},
      session ? { session } : {},
    );
    console.log(
      `Deleted ${deleteResult.deletedCount} documents from ${this.entityModel.collection.name}`,
    );
    return deleteResult;
  }
}
