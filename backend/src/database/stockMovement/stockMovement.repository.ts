import { Model, ClientSession, Types } from 'mongoose';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { EntityRepository } from '../generic/base.generic';
import { PaginationInterface } from '../generic/pagination-dto.generic';
import { CreateStockMovementInput } from './dtos/create-stock-movement.dto';
import { StockMovement, StockMovementDocument } from './stockMovement.model';
import { AddBarcodesStockMovementDto } from './dtos/add-bar-codes.dto';
import {
  StatusEnum,
  ProductTypeEnum,
  MovementOperationEnum,
} from 'src/common/enums';
import { RemoveBarcodesStockMovementDto } from './dtos/remove-bar-codes.dto';
import { UpdateStockMovementInput } from './dtos/update-stock-movement.dto';
import { AddBatchOriginToStockMovementDto } from './dtos/add-batch-origin.dto';
import { RemoveBatchOriginFromStockMovementDto } from './dtos/remove-batch-origin.dto';
@Injectable()
export class StockMovementRepository extends EntityRepository<StockMovementDocument> {
  constructor(
    @InjectModel(StockMovement.name)
    private stockMovementModel: Model<StockMovementDocument>,
  ) {
    super(stockMovementModel);
  }
  async getStockMovementByArgs(args: object, session?: ClientSession) {
    const stockMovement = await this.findOne(
      {
        ...args,
        deleted: false,
      },
      {},
      session ? session : undefined,
    );
    return stockMovement || null;
  }
  async createStockMovement(
    stockMovementInput: CreateStockMovementInput,
    session?: ClientSession,
  ) {
    const createdStock = new this.stockMovementModel({
      ...stockMovementInput,
      warehouseOriginId: new Types.ObjectId(
        stockMovementInput.warehouseOriginId,
      ),
      warehouseDestinationId: new Types.ObjectId(
        stockMovementInput.warehouseDestinationId,
      ),
    });
    return await createdStock.save(session ? { session } : {});
  }
  async updateStockMovement(stockMovementInput: UpdateStockMovementInput) {
    return this.stockMovementModel.updateOne(
      {
        _id: stockMovementInput.id,
        deleted: false,
      },
      {
        $set: {
          ...stockMovementInput,
        },
      },
      {
        returnDocument: 'after',
      },
    );
  }
  async getStockMovements(inputPagination: PaginationInterface) {
    const stockMovements = await this.getAllPaginated(inputPagination);
    return stockMovements;
  }

  async tryToChangeProcessStockMovementReady(
    stockMovementId: Types.ObjectId,
    stocks: { stockId: Types.ObjectId }[],
    session?: ClientSession,
  ) {
    const stockMovement = await this.getStockMovementByArgs(
      {
        _id: stockMovementId,
        isStockMoved: false,
      },
      session,
    );
    if (!stockMovement) return null;
    for (const item of stockMovement.items) {
      const stock = stocks.find(
        (stock) => stock.stockId.toString() === item.stockId.toString(),
      );
      if (!stock) {
        continue;
      }
      switch (item.movementOperation) {
        case MovementOperationEnum.MOVE_BATCH:
          if (item.batchIdDestination) {
            item.batchIdDestination = null;
          }
          if (item.batchIdOrigin) {
            item.isReadyToMoveStockProcess = true;
          } else {
            item.isReadyToMoveStockProcess = false;
          }
          break;
        case MovementOperationEnum.MOVE_STOCKS:
          if (item.barcodeMandatory) {
            if (item.stockBarcodes.length === item.stockQty) {
              item.isReadyToMoveStockProcess = true;
            } else {
              item.isReadyToMoveStockProcess = false;
            }
          } else {
            item.isReadyToMoveStockProcess = true;
          }
          break;
        case MovementOperationEnum.MOVE_STOCKS_BATCH:
          if (item.batchIdOrigin) {
            item.isReadyToMoveStockProcess = true;
          } else {
            item.isReadyToMoveStockProcess = false;
          }
          break;
      }
    }
    if (stockMovement.items.every((item) => item.isReadyToMoveStockProcess)) {
      stockMovement.isReadyToMoveStockProcess = true;
    } else {
      stockMovement.isReadyToMoveStockProcess = false;
    }
    stockMovement.isProcessStarted = true;
    await stockMovement.save(session ? { session } : {});
    return stockMovement;
  }

  async addBarCodes(
    addBarcodesInput: AddBarcodesStockMovementDto,
    session?: ClientSession,
  ) {
    const stockMovement = await this.getStockMovementByArgs(
      {
        _id: addBarcodesInput.id,
        isStockMoved: false,
      },
      session,
    );
    if (!stockMovement) {
      return {
        status: StatusEnum.ERROR,
        message: 'movimiento de stock no encontrado',
        data: null,
      };
    }
    addBarcodesInput.items.forEach((item) => {
      // find item on db
      const index = stockMovement.items.findIndex(
        (itemDb) => itemDb.id.toString() === item.id.toString(),
      );
      if (index !== -1) {
        if (stockMovement.items[index].productType !== ProductTypeEnum.UNIT) {
          return {
            status: StatusEnum.ERROR,
            message: `No se puede agregar codigos de barra a un movimiento de stock de productos por lotes`,
            data: null,
          };
        }
        if (!stockMovement.items[index].barcodeMandatory) {
          return {
            status: StatusEnum.ERROR,
            message: `No se puede agregar codigos de barra a un movimiento de stock con codigo de barra opcional`,
            data: null,
          };
        }
        if (
          stockMovement.items[index].movementOperation !==
          MovementOperationEnum.MOVE_STOCKS
        ) {
          // TODO: camino para MovementOperationEnum.MOVE_STOCKS_BATCH
          return {
            status: StatusEnum.ERROR,
            message: `No se puede agregar codigos de barra a un movimiento de stock de productos por lotes`,
            data: null,
          };
        }
        // check repeated items
        const repeatedItems = item.barCodes.filter((barCode) =>
          stockMovement.items[index].stockBarcodes.includes(barCode),
        );
        if (repeatedItems.length > 0) {
          return {
            status: StatusEnum.ERROR,
            message: `los siguientes codigos de barra ya se encuentran en el movimiento de stock: ${repeatedItems.join(
              ',',
            )}`,
            data: null,
          };
        }
        // check if the sum acomplish the qty
        if (
          item.barCodes.length +
            stockMovement.items[index].stockBarcodes.length <=
          stockMovement.items[index].stockQty
        ) {
          // push new items
          stockMovement.items[index].stockBarcodes.push(...item.barCodes);
          // change status
          if (
            stockMovement.items[index].stockBarcodes.length ===
            stockMovement.items[index].stockQty
          ) {
            stockMovement.items[index].isReadyToMoveStockProcess = true;
          }
        } else {
          return {
            status: StatusEnum.ERROR,
            message: `la cantidad de codigos de barra a agregar no puede ser mayor a la cantidad de productos en el movimiento de stock: ${item.barCodes.join(
              ',',
            )}`,
            data: null,
          };
        }
      }
    });
    // save
    stockMovement.isProcessStarted = true;
    await stockMovement.save(session ? { session } : {});
    const updatedStockMovementProccess = await this.getStockMovementByArgs(
      {
        _id: addBarcodesInput.id,
      },
      session,
    );
    return updatedStockMovementProccess;
  }

  async removeBarcodes(
    removeBarcodesInput: RemoveBarcodesStockMovementDto,
    session?: ClientSession,
  ) {
    let stockMovement = await this.getStockMovementByArgs(
      {
        _id: removeBarcodesInput.id,
        isStockMoved: false,
      },
      session,
    );
    if (!stockMovement) {
      return {
        status: StatusEnum.ERROR,
        message: 'movimiento de stock no encontrado',
        data: null,
      };
    }
    removeBarcodesInput.items.forEach((item) => {
      // find item on db
      const index = stockMovement.items.findIndex(
        (itemDb) => itemDb.id.toString() === item.id.toString(),
      );
      if (index !== -1) {
        if (stockMovement.items[index].productType !== ProductTypeEnum.UNIT) {
          return {
            status: StatusEnum.ERROR,
            message: `No se puede remover codigos de barra a un movimiento de stock de productos por lotes`,
            data: null,
          };
        }
        if (!stockMovement.items[index].barcodeMandatory) {
          return {
            status: StatusEnum.ERROR,
            message: `No se puede remover codigos de barra a un movimiento de stock con codigo de barra opcional`,
            data: null,
          };
        }
        if (
          stockMovement.items[index].movementOperation !==
          MovementOperationEnum.MOVE_STOCKS
        ) {
          // TODO: camino para MovementOperationEnum.MOVE_STOCKS_BATCH
          return {
            status: StatusEnum.ERROR,
            message: `No se puede remover codigos de barra a un movimiento de stock de productos por lotes`,
            data: null,
          };
        }
        // remove items
        stockMovement.items[index].stockBarcodes = stockMovement.items[
          index
        ].stockBarcodes.filter((barCode) => !item.barCodes.includes(barCode));
      }
    });
    // save
    stockMovement = await stockMovement.save(session ? { session } : {});
    const updatedStockMovementProccess = await this.getStockMovementByArgs(
      {
        _id: stockMovement.id,
      },
      session,
    );
    return updatedStockMovementProccess;
  }
  async addStockMovementStocksToStock(
    stockId: Types.ObjectId,
    session?: ClientSession,
  ) {
    const stockMovement = await this.getStockMovementByArgs({
      _id: stockId,
      isReadyToMoveStockProcess: true,
    });
    if (!stockMovement) return null;
    stockMovement.isStockMoved = true;
    stockMovement.stockMovementDate = new Date();
    return await stockMovement.save(session ? { session } : {});
  }
  async addBatchOriginToStockMovement(
    addBatchOriginToStockMovementInput: AddBatchOriginToStockMovementDto,
    session?: ClientSession,
  ) {
    const stockMovement = await this.getStockMovementByArgs(
      {
        _id: addBatchOriginToStockMovementInput.id,
        isStockMoved: false,
      },
      session,
    );
    if (!stockMovement) {
      return {
        status: StatusEnum.ERROR,
        message: 'movimiento de stock no encontrado',
        data: null,
      };
    }
    addBatchOriginToStockMovementInput.items.forEach((item) => {
      const index = stockMovement.items.findIndex(
        (itemDb) => itemDb.id.toString() === item.itemId.toString(),
      );
      if (index !== -1) {
        stockMovement.items[index].batchIdOrigin = new Types.ObjectId(
          item.batchIdOrigin,
        );
        stockMovement.items[index].stockQty = item.stockQty;
        stockMovement.items[index].stockBarcodes = [];
      }
      if (stockMovement.items[index].productType !== ProductTypeEnum.BATCH) {
        return {
          status: StatusEnum.ERROR,
          message: `No se puede agregar batch a un movimiento de stock de productos unitarios`,
          data: null,
        };
      }
      if (
        stockMovement.items[index].movementOperation !==
        MovementOperationEnum.MOVE_BATCH
      ) {
        return {
          status: StatusEnum.ERROR,
          message: `No se puede agregar batch a un movimiento de stock que no es de tipo batch`,
          data: null,
        };
      }
    });
    await stockMovement.save(session ? { session } : {});
    const updatedStockMovementProccess = await this.getStockMovementByArgs(
      {
        _id: stockMovement.id,
      },
      session,
    );
    return updatedStockMovementProccess;
  }
  async removeBatchOriginFromStockMovement(
    removeBatchOriginFromStockMovementInput: RemoveBatchOriginFromStockMovementDto,
    session?: ClientSession,
  ) {
    const stockMovement = await this.getStockMovementByArgs(
      {
        _id: removeBatchOriginFromStockMovementInput.id,
        isStockMoved: false,
      },
      session,
    );
    if (!stockMovement) {
      return {
        status: StatusEnum.ERROR,
        message: 'movimiento de stock no encontrado',
        data: null,
      };
    }
    removeBatchOriginFromStockMovementInput.items.forEach((item) => {
      const index = stockMovement.items.findIndex(
        (itemDb) => itemDb.id.toString() === item.itemId.toString(),
      );
      if (index !== -1) {
        stockMovement.items[index].batchIdOrigin = null;
      }
      if (stockMovement.items[index].productType !== ProductTypeEnum.BATCH) {
        return {
          status: StatusEnum.ERROR,
          message: `No se puede agregar batch a un movimiento de stock de productos unitarios`,
          data: null,
        };
      }
      if (
        stockMovement.items[index].movementOperation !==
        MovementOperationEnum.MOVE_BATCH
      ) {
        return {
          status: StatusEnum.ERROR,
          message: `No se puede agregar batch a un movimiento de stock que no es de tipo batch`,
          data: null,
        };
      }
      stockMovement.items[index].batchIdOrigin = null;
    });
    await stockMovement.save(session ? { session } : {});
    const updatedStockMovementProccess = await this.getStockMovementByArgs(
      {
        _id: stockMovement.id,
      },
      session,
    );
    return {
      status: StatusEnum.OK,
      message: 'batch de origen removido correctamente',
      data: updatedStockMovementProccess,
    };
  }
  async removeBarcodesFromStockMovement(
    barcodes: string[],
    excludeStockMovementIds: Types.ObjectId[],
    session?: ClientSession,
  ) {
    const stockMovements = await this.stockMovementModel.updateMany(
      {
        'items.stockBarcodes': { $in: barcodes },
        isStockMoved: false,
        _id: { $nin: excludeStockMovementIds },
      },
      {
        $pull: {
          'items.$.stockBarcodes': { $in: barcodes },
          'items.$.isReadyToMoveStockProcess': false,
          isReadyToMoveStockProcess: false,
        },
      },
      { session },
    );
    return stockMovements;
  }
  async removeBatchBarcodeFromStockMovement(
    batchIds: Types.ObjectId[],
    excludeStockMovementIds: Types.ObjectId[],
    session?: ClientSession,
  ) {
    const stockMovements = await this.stockMovementModel.updateMany(
      {
        isStockMoved: false,
        _id: { $nin: excludeStockMovementIds },
        $or: [
          {
            'items.batchIdOrigin': { $in: batchIds },
          },
          {
            'items.batchIdDestination': { $in: batchIds },
          },
        ],
      },
      {
        $pull: {
          'items.$.batchIdOrigin': null,
          'items.$.batchIdDestination': null,
          'items.$.isReadyToMoveStockProcess': false,
          'items.$.stockQty': 0,
          'items.$.stockBarcodes': [],
          isReadyToMoveStockProcess: false,
        },
      },
      { session },
    );
    return stockMovements;
  }
  // Statistics methods
  async getStockMovementsCount(filter: object = {}) {
    return await this.stockMovementModel.countDocuments({
      ...filter,
      deleted: false,
    });
  }

  async getStockMovementsByWarehouse() {
    return await this.stockMovementModel.aggregate([
      { $match: { deleted: false } },
      {
        $group: {
          _id: '$warehouseOriginId',
          count: { $sum: 1 },
          completed: {
            $sum: { $cond: [{ $eq: ['$isStockMoved', true] }, 1, 0] },
          },
          pending: {
            $sum: {
              $cond: [
                {
                  $and: [
                    { $eq: ['$isProcessStarted', false] },
                    { $eq: ['$isStockMoved', false] },
                  ],
                },
                1,
                0,
              ],
            },
          },
        },
      },
      {
        $lookup: {
          from: 'warehouses',
          localField: '_id',
          foreignField: '_id',
          as: 'warehouse',
        },
      },
      {
        $project: {
          warehouseName: { $arrayElemAt: ['$warehouse.name', 0] },
          count: 1,
          completed: 1,
          pending: 1,
        },
      },
    ]);
  }

  async getStockMovementsByMonth() {
    const twelveMonthsAgo = new Date();
    twelveMonthsAgo.setMonth(twelveMonthsAgo.getMonth() - 12);

    return await this.stockMovementModel.aggregate([
      {
        $match: {
          deleted: false,
          createdAt: { $gte: twelveMonthsAgo },
        },
      },
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' },
          },
          count: { $sum: 1 },
          completed: {
            $sum: { $cond: [{ $eq: ['$isStockMoved', true] }, 1, 0] },
          },
        },
      },
      {
        $sort: { '_id.year': 1, '_id.month': 1 },
      },
      {
        $project: {
          month: {
            $concat: [
              { $toString: '$_id.year' },
              '-',
              { $toString: '$_id.month' },
            ],
          },
          count: 1,
          completed: 1,
        },
      },
    ]);
  }

  async getTotalItemsMoved() {
    const result = await this.stockMovementModel.aggregate([
      { $match: { deleted: false, isStockMoved: true } },
      {
        $unwind: '$items',
      },
      {
        $group: {
          _id: null,
          totalItems: { $sum: '$items.stockQty' },
        },
      },
    ]);
    return result.length > 0 ? result[0].totalItems : 0;
  }

  async getAverageItemsPerMovement() {
    const result = await this.stockMovementModel.aggregate([
      { $match: { deleted: false } },
      {
        $group: {
          _id: null,
          totalMovements: { $sum: 1 },
          totalItems: {
            $sum: {
              $reduce: {
                input: '$items',
                initialValue: 0,
                in: { $add: ['$$value', '$$this.stockQty'] },
              },
            },
          },
        },
      },
    ]);

    if (result.length === 0 || result[0].totalMovements === 0) {
      return 0;
    }

    return result[0].totalItems / result[0].totalMovements;
  }
}
