import { Model, ClientSession, Types } from 'mongoose';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { EntityRepository } from '../generic/base.generic';
import { PaginationInterface } from '../generic/pagination-dto.generic';
import { CreateStockReceptionInput } from './dtos/create-stock-reception.dto';
import { StockReceptionDocument, StockReception } from './stockReception.model';
import { UpdateStockReceptionInput } from './dtos/update-stock-reception.dto';
import { AddBarcodesDto } from './dtos/add-bar-codes.dto';
import { ProductTypeEnum, StatusEnum } from 'src/common/enums';
import { RemoveBarcodesDto } from './dtos/remove-bar-codes.dto';
import { AddBatchBarcodeDto } from 'src/graphql/stockReceptions/dto/add-batch-barcode.dto';
import { RemoveBatchBarcodeDto } from 'src/graphql/stockReceptions/dto/remove-batch-barcode.dto';
@Injectable()
export class StockReceptionRepository extends EntityRepository<StockReceptionDocument> {
  constructor(
    @InjectModel(StockReception.name)
    private stockReceptionModel: Model<StockReceptionDocument>,
  ) {
    super(stockReceptionModel);
  }
  async getStockReceptionByArgs(args: object) {
    const stockReception = await this.findOne({
      ...args,
      deleted: false,
    });
    return stockReception || null;
  }
  async createStockReception(
    StockRecenptionInput: CreateStockReceptionInput,
    session?: ClientSession,
  ) {
    const createdStock = new this.stockReceptionModel({
      ...StockRecenptionInput,
      warehouseId: new Types.ObjectId(StockRecenptionInput.warehouseId),
    });
    return await createdStock.save(session ? { session } : {});
  }
  async updateStockReception(stockReceptionInput: UpdateStockReceptionInput) {
    return this.stockReceptionModel.updateOne(
      {
        _id: stockReceptionInput.id,
        deleted: false,
      },
      {
        $set: {
          ...stockReceptionInput,
        },
      },
      {
        returnDocument: 'after',
      },
    );
  }
  async getStockReceptions(inputPagination: PaginationInterface) {
    const stockReceptions = await this.getAllPaginated(inputPagination);
    return stockReceptions;
  }
  async tryToChangeProcessStockReceptionReady(
    stockReceptionId: Types.ObjectId,
    stocks: { stockId: Types.ObjectId; barcodeMandatory: boolean }[],
    session?: ClientSession,
  ) {
    const stockReception = await this.getStockReceptionByArgs({
      _id: stockReceptionId,
      isStockAdded: false,
    });
    if (!stockReception) return null;
    for (const item of stockReception.items) {
      const stock = stocks.find(
        (stock) => stock.stockId.toString() === item.stockId.toString(),
      );
      if (!stock) {
        continue;
      }

      if (item.productType === ProductTypeEnum.UNIT) {
        if (stock.barcodeMandatory) {
          if (item.stockBarcodes.length === item.stockQty) {
            item.isReadyToAddedProcess = true;
          } else {
            item.isReadyToAddedProcess = false;
          }
        } else {
          item.isReadyToAddedProcess = true;
        }
        // product batch
      } else {
        if (stock.barcodeMandatory) {
          if (
            item.batchBarcode &&
            item.stockBarcodes.length === item.stockQty
          ) {
            item.isReadyToAddedProcess = true;
          } else {
            item.isReadyToAddedProcess = false;
          }
        } else {
          if (item.batchBarcode) {
            item.isReadyToAddedProcess = true;
          } else {
            item.isReadyToAddedProcess = false;
          }
        }
      }
    }
    if (stockReception.items.every((item) => item.isReadyToAddedProcess)) {
      stockReception.isReadyToAddToStockProcess = true;
    } else {
      stockReception.isReadyToAddToStockProcess = false;
    }
    return await stockReception.save(session ? { session } : {});
  }
  async addStockReceptionStocksToStock(
    stockId: Types.ObjectId,
    session?: ClientSession,
  ) {
    const stockReception = await this.getStockReceptionByArgs({
      _id: stockId,
      isReadyToAddToStockProcess: true,
    });
    if (!stockReception) return null;
    stockReception.isStockAdded = true;
    stockReception.stockAddedDate = new Date();
    return await stockReception.save(session ? { session } : {});
  }
  async addBarCodes(addBarcodesInput: AddBarcodesDto, session?: ClientSession) {
    const stockReception = await this.getStockReceptionByArgs({
      _id: addBarcodesInput.id,
      isStockAdded: false,
    });
    if (!stockReception) {
      return {
        status: StatusEnum.ERROR,
        message: 'recepcion de stock no encontrada',
        data: null,
      };
    }
    addBarcodesInput.items.forEach((item) => {
      // find item on db
      const index = stockReception.items.findIndex(
        (itemDb) => itemDb.id.toString() === item.id.toString(),
      );
      if (index !== -1) {
        // check repeated items
        const repeatedItems = item.barCodes.filter((barCode) =>
          stockReception.items[index].stockBarcodes.includes(barCode),
        );
        if (repeatedItems.length > 0) {
          return {
            status: StatusEnum.ERROR,
            message: `los siguientes codigos de barra ya se encuentran en la recepcion de stock: ${repeatedItems.join(
              ',',
            )}`,
            data: null,
          };
        }
        // check if the sum acomplish the qty
        if (
          item.barCodes.length +
            stockReception.items[index].stockBarcodes.length <=
          stockReception.items[index].stockQty
        ) {
          // push new items
          stockReception.items[index].stockBarcodes.push(...item.barCodes);
          // change status
          if (
            stockReception.items[index].stockBarcodes.length ===
            stockReception.items[index].stockQty
          ) {
            stockReception.items[index].isReadyToAddedProcess = true;
          }
        } else {
          return {
            status: StatusEnum.ERROR,
            message: `la cantidad de codigos de barra a agregar no puede ser mayor a la cantidad de productos en la recepcion de stock: ${item.barCodes.join(
              ',',
            )}`,
            data: null,
          };
        }
      }
    });
    // save
    stockReception.isProcessStarted = true;
    await stockReception.save(session ? { session } : {});
    const updatedStockReceptionProccess = await this.getStockReceptionByArgs({
      _id: addBarcodesInput.id,
    });
    return updatedStockReceptionProccess;
  }
  async removeBarcodes(removeBarcodesInput: RemoveBarcodesDto) {
    let stockReception = await this.getStockReceptionByArgs({
      _id: removeBarcodesInput.id,
      isStockAdded: false,
    });
    if (!stockReception) {
      return {
        status: StatusEnum.ERROR,
        message: 'factura no encontrada',
        data: null,
      };
    }
    removeBarcodesInput.items.forEach((item) => {
      // find item on db
      const index = stockReception.items.findIndex(
        (itemDb) => itemDb.id.toString() === item.id.toString(),
      );
      if (index !== -1) {
        // remove items
        stockReception.items[index].stockBarcodes = stockReception.items[
          index
        ].stockBarcodes.filter((barCode) => !item.barCodes.includes(barCode));
      }
    });
    // save
    if (
      stockReception.items.filter((item) => item.stockBarcodes.length === 0)
        .length === stockReception.items.length
    ) {
      stockReception.isProcessStarted = false;
    }
    stockReception = await stockReception.save();
    const updatedStockReceptionProccess = await this.getStockReceptionByArgs({
      _id: stockReception.id,
    });
    return {
      message: 'items removidos',
      status: StatusEnum.OK,
      data: updatedStockReceptionProccess,
    };
  }
  async addBatchBarcode(addBatchBarcodeInput: AddBatchBarcodeDto) {
    const stockReception = await this.getStockReceptionByArgs({
      _id: addBatchBarcodeInput.id,
      isStockAdded: false,
    });
    if (!stockReception) {
      return {
        status: StatusEnum.ERROR,
        message: 'recepcion de stock no encontrada',
        data: null,
      };
    }
    addBatchBarcodeInput.items.forEach((item) => {
      const index = stockReception.items.findIndex(
        (itemDb) => itemDb.id.toString() === item.id.toString(),
      );
      if (index !== -1) {
        stockReception.items[index].batchBarcode = item.batchBarcode;
      }
    });
    await stockReception.save();
    const updatedStockReceptionProccess = await this.getStockReceptionByArgs({
      _id: stockReception.id,
    });
    return {
      message: 'batch barcode agregado',
      status: StatusEnum.OK,
      data: updatedStockReceptionProccess,
    };
  }
  async removeBatchBarcode(removeBatchBarcodeInput: RemoveBatchBarcodeDto) {
    const stockReception = await this.getStockReceptionByArgs({
      _id: removeBatchBarcodeInput.id,
      isStockAdded: false,
    });
    if (!stockReception) {
      return {
        status: StatusEnum.ERROR,
        message: 'recepcion de stock no encontrada',
        data: null,
      };
    }
    removeBatchBarcodeInput.barcodes.forEach((barcode) => {
      const index = stockReception.items.findIndex(
        (itemDb) => itemDb.batchBarcode && itemDb.batchBarcode === barcode,
      );
      if (index !== -1) {
        stockReception.items[index].batchBarcode = null;
        stockReception.items[index].isReadyToAddedProcess = false;
      }
    });
    await stockReception.save();
    const updatedStockReceptionProccess = await this.getStockReceptionByArgs({
      _id: stockReception.id,
    });
    return {
      message: 'batch barcodes removidos',
      status: StatusEnum.OK,
      data: updatedStockReceptionProccess,
    };
  }
  async removeBarcodesFromStockReception(
    barcodes: string[],
    excludeStockReceptionIds: Types.ObjectId[],
    session?: ClientSession,
  ) {
    const stockReceptions = await this.stockReceptionModel.updateMany(
      {
        'items.stockBarcodes': { $in: barcodes },
        isStockAdded: false,
        _id: { $nin: excludeStockReceptionIds },
      },
      {
        $pull: {
          'items.$.stockBarcodes': { $in: barcodes },
          'items.$.isReadyToAddedProcess': false,
          isReadyToAddedProcess: false,
        },
      },
      {
        session,
      },
    );
    return stockReceptions;
  }
  async removeBatchBarcodeFromStockReception(
    batchBarcodes: string[],
    excludeStockReceptionIds: Types.ObjectId[],
    session?: ClientSession,
  ) {
    const stockReceptions = await this.stockReceptionModel.updateMany(
      {
        'items.batchBarcode': { $in: batchBarcodes },
        isStockAdded: false,
        _id: { $nin: excludeStockReceptionIds },
      },
      {
        $pull: {
          'items.$.batchBarcode': null,
          'items.$.stockBarcodes': [],
          'items.$.isReadyToAddedProcess': false,
          isReadyToAddedProcess: false,
        },
      },
      {
        session,
      },
    );
    return stockReceptions;
  }
}
