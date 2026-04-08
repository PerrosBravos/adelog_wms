import { ClientSession, Model, Types } from 'mongoose';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Stock, StockDocument } from './stock.model';
import { EntityRepository } from '../generic/base.generic';
import { PaginationInterface } from '../generic/pagination-dto.generic';
import { CreateStockInput } from './dtos/create-stock.dto';
import { UpdateStockInput } from './dtos/update-stock.dto';
import { SortOrderEnum } from 'src/common/enums';

@Injectable()
export class StockRepository extends EntityRepository<StockDocument> {
  async countStocks(filter: object) {
    return this.count(
      {
        ...filter,
        deleted: false,
      },
      null,
    );
  }

  constructor(
    @InjectModel(Stock.name) private stockModel: Model<StockDocument>,
  ) {
    super(stockModel);
  }

  async getStocks(inputPagination: PaginationInterface) {
    // Filter stocks with movement (qty > 0) OR history (updatedAt != createdAt)
    const paginationWithFilter = {
      ...inputPagination,
      filter: {
        ...inputPagination.filter,
        $or: [
          { qty: { $gt: 0 } },
          { $expr: { $ne: ['$createdAt', '$updatedAt'] } },
        ],
      },
      sortBy: inputPagination.sortBy || 'qty', // Default sort by quantity
      sortOrder: inputPagination.sortOrder || SortOrderEnum.DESC, // Default DESC (highest first)
    };

    const stocks = await this.getAllPaginated(paginationWithFilter);
    return stocks;
  }

  async getStockByArgs(args: object, session?: ClientSession) {
    const stock = await this.findOne(
      {
        ...args,
        deleted: false,
      },
      undefined,
      session,
    );
    return stock || null;
  }
  async getStocksByArgs(args: object) {
    const stocks = await this.find({
      ...args,
      deleted: false,
    });
    return stocks;
  }
  async createStock(stock: CreateStockInput, session?: ClientSession) {
    const createdStock = new this.stockModel({
      ...stock,
      warehouseId: new Types.ObjectId(stock.warehouseId),
    });
    return await createdStock.save(session ? { session } : {});
  }
  async updateStock(stock: UpdateStockInput, session?: ClientSession) {
    const stockToUpdate = await this.stockModel.findOne(
      { _id: stock.id },
      null,
      session ? { session } : {},
    );
    if (!stockToUpdate) return null;
    const {
      alertStock,
      externalQuantity,
      externalQuantityAvailable,
      externalQuantityLastUpdated,
      externalQuantityReserved,
      qty,
      status,
      stockBarCodes,
      sku,
      batches,
    } = stock;
    if (sku && typeof sku === 'string') {
      stockToUpdate.sku = sku;
    }
    if (Array.isArray(stockBarCodes)) {
      stockToUpdate.stockBarCodes = stockBarCodes;
    }
    if (typeof alertStock === 'number') {
      stockToUpdate.alertStock = alertStock;
    }
    if (typeof externalQuantity === 'number') {
      stockToUpdate.externalQuantity = externalQuantity;
    }
    if (typeof externalQuantityAvailable === 'number') {
      stockToUpdate.externalQuantityAvailable = externalQuantityAvailable;
    }
    if (
      externalQuantityLastUpdated instanceof Date &&
      typeof externalQuantity === 'number'
    ) {
      stockToUpdate.externalQuantityLastUpdated = externalQuantityLastUpdated;
    }
    if (typeof externalQuantityReserved === 'number') {
      stockToUpdate.externalQuantityReserved = externalQuantityReserved;
    }
    if (typeof qty === 'number') {
      stockToUpdate.qty = qty;
    }
    if (typeof status === 'boolean') {
      stockToUpdate.status = status;
    }
    if (Array.isArray(batches)) {
      for (const batch of batches) {
        if (batch.id) {
          if ('delete' in batch && batch.delete) {
            stockToUpdate.batches = stockToUpdate.batches.filter(
              (b) => b.id.toString() !== batch.id.toString(),
            );
            continue;
          }
          const batchToUpdate = stockToUpdate.batches.find(
            (b) => b.id.toString() === batch.id.toString(),
          );
          if (batchToUpdate) {
            if (batch.batchBarcode) {
              batchToUpdate.batchBarcode = batch.batchBarcode;
            }
            if (batch.stockQty) {
              batchToUpdate.stockQty = batch.stockQty;
            }
            if (batch.stockBarCodes) {
              batchToUpdate.stockBarCodes = batch.stockBarCodes;
            }
            if (batch.height) {
              batchToUpdate.height = batch.height;
            }
            if (batch.length) {
              batchToUpdate.length = batch.length;
            }
            if (batch.width) {
              batchToUpdate.width = batch.width;
            }
            if (batch.weight) {
              batchToUpdate.weight = batch.weight;
            }
          } else {
            stockToUpdate.batches.push({
              ...batch,
              createdAt: new Date(),
              createdBy: null,
              batchBarcode: batch.batchBarcode ?? '',
              stockQty: batch.stockQty ?? 0,
              stockBarCodes: batch.stockBarCodes ?? [],
              height: batch.height ?? 0,
              length: batch.length ?? 0,
              width: batch.width ?? 0,
              weight: batch.weight ?? 0,
              id: batch.id ?? new Types.ObjectId(),
            });
          }
        } else {
          stockToUpdate.batches.push({
            ...batch,
            id: new Types.ObjectId(),
            createdAt: new Date(),
            createdBy: stockToUpdate.createdBy,
            batchBarcode: batch.batchBarcode ?? '',
            stockQty: batch.stockQty ?? 0,
            stockBarCodes: batch.stockBarCodes ?? [],
            height: batch.height ?? 0,
            length: batch.length ?? 0,
            width: batch.width ?? 0,
            weight: batch.weight ?? 0,
          });
        }
      }
    }
    return await stockToUpdate.save(session ? { session } : {});
  }
}
