import { Injectable } from '@nestjs/common';
import { Types } from 'mongoose';
import { ProductTypeEnum, StatusEnum } from 'src/common/enums';
import { PaginationInterface } from 'src/database/generic/pagination-dto.generic';
import { StockReceptionRepository } from 'src/database/stockReception/stockReception.repository';
import { CreateStockReceptionInput } from './dto/createStockReceptions.dto';
import { v4 } from 'uuid';
import { StockRepository } from 'src/database/stock/stock.repository';
import { WarehouseRepository } from 'src/database/warehouse/warehouse.repository';
import { AddBatchBarcodeDto } from './dto/add-batch-barcode.dto';
import { RemoveBatchBarcodeDto } from './dto/remove-batch-barcode.dto';
import { AddBarcodeStockReceptionDto } from './dto/add-barcodes-stock-reception.dto';
import { RemoveBarcodeStockReceptionDto } from './dto/remove-barcodes-stock-reception.dto';
import { VariantRepository } from 'src/database/variant/variant.repository';

@Injectable()
export class StockReceptionsService {
  constructor(
    private readonly stockReceptionRepository: StockReceptionRepository,
    private readonly stockRepository: StockRepository,
    private readonly warehouseRepository: WarehouseRepository,
    private readonly variantRepository: VariantRepository,
  ) { }

  async getStockReceptions(inputPagination: PaginationInterface) {
    try {
      const invoices =
        await this.stockReceptionRepository.getStockReceptions(inputPagination);
      return {
        ...invoices,
        status: StatusEnum.OK,
        message: 'recepción de stocks encontradas',
      };
    } catch (error) {
      return {
        status: StatusEnum.ERROR,
        message: error.message,
        data: null,
        totalRecords: 0,
        totalPages: 0,
        rows: inputPagination.rows,
        currentPage: inputPagination.page,
      };
    }
  }

  async getStockReceptionById(id: Types.ObjectId) {
    try {
      const stockReception =
        await this.stockReceptionRepository.getStockReceptionByArgs({
          _id: id,
        });
      if (!stockReception) throw new Error('recepción de stock no encontrada');
      return {
        data: stockReception,
        status: StatusEnum.OK,
        message: 'recepción de stock encontrado',
      };
    } catch (error) {
      return {
        status: StatusEnum.ERROR,
        message: error.message,
        data: null,
      };
    }
  }
  async createStockReception(input: CreateStockReceptionInput) {
    try {
      const resolvedItems: any[] = [];
      const stocks: any[] = [];

      for (const item of input.items) {
        let stockId = item.stockId;
        let stock;

        if (stockId) {
          stock = await this.stockRepository.getStockByArgs({
            _id: new Types.ObjectId(stockId),
          });
          if (!stock) throw new Error(`Stock not found for id ${stockId}`);
        } else if (item.productId) {
          // Resolve by productId + warehouseId
          stock = await this.stockRepository.getStockByArgs({
            variantId: new Types.ObjectId(item.productId),
            warehouseId: new Types.ObjectId(input.warehouseId),
          });

          if (!stock) {
            const variant = await this.variantRepository.getVariantByArgs({
              _id: new Types.ObjectId(item.productId),
            });
            if (!variant)
              throw new Error(`Product not found ${item.productId}`);

            // Create Stock
            stock = await this.stockRepository.createStock({
              code: variant.code,
              sku: variant.code,
              variantId: variant.id,
              warehouseId: new Types.ObjectId(input.warehouseId),
              qty: 0,
              alertStock: 0,
              externalQuantity: 0,
              externalQuantityReserved: 0,
              externalQuantityAvailable: 0,
              externalQuantityLastUpdated: new Date(),
              productType: variant.productType,
              barcodeMandatory: false,
              status: true,
            });
          }
          stockId = stock.id;
        } else {
          throw new Error('Item missing stockId and productId');
        }
        stocks.push(stock);
        resolvedItems.push({
          ...item,
          stockId: stockId,
        });
      }

      const stockReception =
        await this.stockReceptionRepository.createStockReception({
          originalData: '' as any,
          isReadyToAddToStockProcess: false,
          isStockAdded: false,
          isProcessStarted: false,
          stockAddedDate: new Date(),
          items: resolvedItems.map((item) => ({
            ...item,
            id: new Types.ObjectId(),
            stockId: new Types.ObjectId(item.stockId),
            isReadyToAddedProcess:
              item.productType === ProductTypeEnum.UNIT &&
              !stocks.find(
                (stock) => stock.id.toString() === item.stockId.toString(),
              )?.barcodeMandatory,
          })),
          note: 'Recepción de stock',
          invoiceNumber: `stock-reception-${new Date().getTime()}`,
          warehouseId: input.warehouseId,
          externalId: input.externalId || null,
        });
      await this.stockReceptionRepository.tryToChangeProcessStockReceptionReady(
        stockReception.id,
        stocks.map((stock) => ({
          stockId: new Types.ObjectId(stock.id),
          barcodeMandatory: stock.barcodeMandatory,
        })),
      );
      return {
        data: stockReception,
        status: StatusEnum.OK,
        message: 'recepción de stock creada correctamente',
      };
    } catch (error) {
      return {
        status: StatusEnum.ERROR,
        message: error.message,
        data: null,
      };
    }
  }
  async addCodeBarStockReception(input: AddBarcodeStockReceptionDto) {
    console.log(
      '🚀 ~ stockReceptions.service.ts:117 ~ StockReceptionsService ~ addCodeBarStockReception ~ input:',
      input,
    );
    try {
      // validate barcodes from stock
      for (const item of input.items) {
        const stock = await this.stockRepository.getStockByArgs({
          _id: new Types.ObjectId(item.stockId),
        });
        if (!stock) throw new Error('stock no encontrado');
        if (!stock.barcodeMandatory)
          throw new Error(`stock ${stock.sku} no tiene códigos de barras`);
      }
      const response = await this.stockReceptionRepository.addBarCodes(input);
      if (response.status === StatusEnum.ERROR) {
        return response;
      }
      const stocks = await this.stockRepository.getStocksByArgs({
        _id: {
          $in: input.items.map((item) => new Types.ObjectId(item.stockId)),
        },
      });
      if (stocks.length !== input.items.length)
        throw new Error('stocks no encontrados');
      await this.stockReceptionRepository.tryToChangeProcessStockReceptionReady(
        input.id,
        stocks.map((stock) => ({
          stockId: new Types.ObjectId(stock.id),
          barcodeMandatory: stock.barcodeMandatory,
        })),
      );
      const updatedStockReceptionProccess =
        await this.stockReceptionRepository.getStockReceptionByArgs({
          _id: input.id,
        });
      return {
        data: updatedStockReceptionProccess,
        status: StatusEnum.OK,
        message: 'recepción de stock actualizada correctamente',
      };
    } catch (error) {
      console.log(
        '🚀 ~ stockReceptions.service.ts:153 ~ StockReceptionsService ~ addCodeBarStockReception ~ error:',
        error,
      );
      return {
        status: StatusEnum.ERROR,
        message:
          error.message ||
          'Error al agregar código de barras a la recepción de stock',
        data: null,
      };
    }
  }
  async removeCodeBarFromStockReception(input: RemoveBarcodeStockReceptionDto) {
    try {
      for (const item of input.items) {
        const stock = await this.stockRepository.getStockByArgs({
          _id: new Types.ObjectId(item.stockId),
        });
        if (!stock) throw new Error('stock no encontrado');
        if (!stock.barcodeMandatory)
          throw new Error(`stock ${stock.sku} no tiene códigos de barras`);
      }
      const stocks = await this.stockRepository.getStocksByArgs({
        _id: {
          $in: input.items.map((item) => new Types.ObjectId(item.stockId)),
        },
      });
      if (stocks.length !== input.items.length)
        throw new Error('stocks no encontrados');
      await this.stockReceptionRepository.removeBarcodes(input);
      await this.stockReceptionRepository.tryToChangeProcessStockReceptionReady(
        input.id,
        stocks.map((stock) => ({
          stockId: new Types.ObjectId(stock.id),
          barcodeMandatory: stock.barcodeMandatory,
        })),
      );
      const updatedStockReceptionProccess =
        await this.stockReceptionRepository.getStockReceptionByArgs({
          _id: input.id,
        });
      return {
        data: updatedStockReceptionProccess,
        status: StatusEnum.OK,
        message: 'recepción de stock actualizada correctamente',
      };
    } catch (error) {
      return {
        status: StatusEnum.ERROR,
        message: error.message,
        data: null,
      };
    }
  }

  async addBatchBarcodeStockReception(input: AddBatchBarcodeDto) {
    try {
      for (const item of input.items) {
        const stock = await this.stockRepository.getStockByArgs({
          _id: new Types.ObjectId(item.stockId),
        });
        if (!stock) throw new Error('stock no encontrado');
        if (stock.productType !== ProductTypeEnum.BATCH)
          throw new Error(`stock ${stock.sku} no es un producto por lotes`);
      }
      await this.stockReceptionRepository.addBatchBarcode(input);
      const stocks = await this.stockRepository.getStocksByArgs({
        _id: {
          $in: input.items.map((item) => new Types.ObjectId(item.stockId)),
        },
      });
      if (stocks.length !== input.items.length)
        throw new Error('stocks no encontrados');
      await this.stockReceptionRepository.tryToChangeProcessStockReceptionReady(
        input.id,
        stocks.map((stock) => ({
          stockId: new Types.ObjectId(stock.id),
          barcodeMandatory: stock.barcodeMandatory,
        })),
      );
      const updatedStockReceptionProccess =
        await this.stockReceptionRepository.getStockReceptionByArgs({
          _id: input.id,
        });
      return {
        data: updatedStockReceptionProccess,
        status: StatusEnum.OK,
        message: 'recepción de stock actualizada correctamente',
      };
    } catch (error) {
      return {
        status: StatusEnum.ERROR,
        message: error.message,
        data: null,
      };
    }
  }
  async removeBatchBarcodeFromStockReception(input: RemoveBatchBarcodeDto) {
    try {
      const stockReception =
        await this.stockReceptionRepository.removeBatchBarcode(input);
      if (!stockReception.data)
        throw new Error('no se encontraron recepciones de stock');
      const stocks = await this.stockRepository.getStocksByArgs({
        _id: {
          $in: stockReception.data.items.map(
            (item) => new Types.ObjectId(item.stockId),
          ),
        },
      });
      await this.stockReceptionRepository.tryToChangeProcessStockReceptionReady(
        input.id,
        stocks.map((stock) => ({
          stockId: new Types.ObjectId(stock.id),
          barcodeMandatory: stock.barcodeMandatory,
        })),
      );
      const updatedStockReceptionProccess =
        await this.stockReceptionRepository.getStockReceptionByArgs({
          _id: input.id,
        });
      return {
        data: updatedStockReceptionProccess,
        status: StatusEnum.OK,
        message: 'recepción de stock actualizada correctamente',
      };
    } catch (error) {
      return {
        status: StatusEnum.ERROR,
        message: error.message,
        data: null,
      };
    }
  }
  async getWarehouseById(id: Types.ObjectId) {
    try {
      const warehouse = await this.warehouseRepository.getWarehouseById(id);
      if (!warehouse) throw new Error('almacén no encontrado');
      return {
        data: warehouse,
        status: StatusEnum.OK,
        message: 'almacén encontrado',
      };
    } catch (error) {
      return {
        status: StatusEnum.ERROR,
        message: error.message,
        data: null,
      };
    }
  }
}
