import { Model, Types } from 'mongoose';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Warehouse, WarehouseDocument } from './warehouse.model';
import { EntityRepository } from '../generic/base.generic';
import { PaginationInterface } from '../generic/pagination-dto.generic';
import {
  UpsertWarehouseInput,
  CreateWarehouseInput,
  UpdateWarehouseInput,
} from './dtos/upsert-warehouse.dto';

@Injectable()
export class WarehouseRepository extends EntityRepository<WarehouseDocument> {
  constructor(
    @InjectModel(Warehouse.name)
    private warehouseModel: Model<WarehouseDocument>,
  ) {
    super(warehouseModel);
  }

  async getWarehouses(inputPagination: PaginationInterface) {
    const warehouses = await this.getAllPaginated(inputPagination);
    return warehouses;
  }
  async getAllWarehouses() {
    const warehouses = await this.find({
      deleted: false,
    });
    return warehouses;
  }
  async upsertWarehouse(warehouseInput: UpsertWarehouseInput) {
    const warehouseUpsert = await this.warehouseModel.updateOne(
      {
        code: warehouseInput.code,
        deleted: false,
      },
      {
        $set: {
          ...warehouseInput,
        },
      },
      {
        upsert: true,
      },
    );
    return warehouseUpsert;
  }
  async getWarehouseById(id: Types.ObjectId) {
    const warehouse = await this.warehouseModel.findById(id);
    return warehouse || null;
  }
  async getWarehouseByArgs(args: object) {
    const warehouse = await this.findOne({
      ...args,
      deleted: false,
    });
    return warehouse || null;
  }

  async createWarehouse(input: CreateWarehouseInput) {
    const warehouse = new this.warehouseModel({
      ...input,
      status: input.status !== undefined ? input.status : true,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    return await warehouse.save();
  }

  async updateWarehouse(id: string, input: UpdateWarehouseInput) {
    const updatedWarehouse = await this.warehouseModel.findByIdAndUpdate(
      id,
      {
        ...input,
        updatedAt: new Date(),
      },
      { new: true },
    );

    return updatedWarehouse;
  }
}
