import { Injectable } from '@nestjs/common';
import { Connection, Types } from 'mongoose';
import { MovementOperationEnum, StatusEnum } from 'src/common/enums';
import { PaginationInterface } from 'src/database/generic/pagination-dto.generic';
import { CreateStockMovementInput } from './dto/createStockMovements.dto';
import { StockRepository } from 'src/database/stock/stock.repository';
import { WarehouseRepository } from 'src/database/warehouse/warehouse.repository';
import { StockMovementRepository } from 'src/database/stockMovement/stockMovement.repository';
import { v4 as uuidv4 } from 'uuid';
import { AddBarcodesStockMovementDto } from 'src/database/stockMovement/dtos/add-bar-codes.dto';
import { RemoveBarcodesStockMovementDto } from 'src/database/stockMovement/dtos/remove-bar-codes.dto';
import { InjectConnection } from '@nestjs/mongoose';
import { AddBatchOriginToStockMovementDto } from 'src/database/stockMovement/dtos/add-batch-origin.dto';
import { RemoveBatchOriginFromStockMovementDto } from 'src/database/stockMovement/dtos/remove-batch-origin.dto';

@Injectable()
export class StockMovementsService {
  constructor(
    private readonly stockMovementRepository: StockMovementRepository,
    private readonly stockRepository: StockRepository,
    private readonly warehouseRepository: WarehouseRepository,
    @InjectConnection() private readonly connection: Connection,
  ) { }

  async getStockMovements(inputPagination: PaginationInterface) {
    try {
      const stockMovements =
        await this.stockMovementRepository.getStockMovements(inputPagination);
      return {
        ...stockMovements,
        status: StatusEnum.OK,
        message: 'movimientos de stocks encontrados',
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

  async getStockMovementById(id: Types.ObjectId) {
    try {
      const stockMovement =
        await this.stockMovementRepository.getStockMovementByArgs({
          _id: id,
        });
      if (!stockMovement) throw new Error('movimiento de stock no encontrado');
      return {
        data: stockMovement,
        status: StatusEnum.OK,
        message: 'movimiento de stock encontrado',
      };
    } catch (error) {
      return {
        status: StatusEnum.ERROR,
        message: error.message,
        data: null,
      };
    }
  }
  async createStockMovement(input: CreateStockMovementInput) {
    try {
      const stockMovement =
        await this.stockMovementRepository.createStockMovement({
          items: input.items.map((item) => {
            let isReadyToMoveStockProcess = false;
            switch (item.movementOperation) {
              case MovementOperationEnum.MOVE_STOCKS:
                isReadyToMoveStockProcess = !item.barcodeMandatory;
                break;
              case MovementOperationEnum.MOVE_BATCH:
                if (item.batchIdOrigin) {
                  isReadyToMoveStockProcess = true;
                }
                break;
              case MovementOperationEnum.MOVE_STOCKS_BATCH:
                isReadyToMoveStockProcess = false;
                break;
            }
            return {
              ...item,
              isReadyToMoveStockProcess,
              stockBarcodes: [],
              id: new Types.ObjectId(),
            };
          }),
          warehouseOriginId: input.warehouseOriginId,
          warehouseDestinationId: input.warehouseDestinationId,
          isReadyToMoveStockProcess: false,
          isStockMoved: false,
          isProcessStarted: false,
          stockMovementDate: new Date(),
          note: `Movimiento de stock ${uuidv4()}`,
        });
      await this.stockMovementRepository.tryToChangeProcessStockMovementReady(
        stockMovement.id,
        input.items.map((item) => ({
          stockId: new Types.ObjectId(item.stockId),
          barcodeMandatory: item.barcodeMandatory,
        })),
      );
      return {
        data: stockMovement,
        status: StatusEnum.OK,
        message: 'movimiento de stock creado correctamente',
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

  async addCodebarStockMovement(input: AddBarcodesStockMovementDto) {
    console.log('🚀 addCodeBarStockMovement input:', JSON.stringify(input, null, 2));
    const session = await this.connection.startSession();
    session.startTransaction();
    try {
      // validate barcodes from stock
      for await (const item of input.items) {
        const stock = await this.stockRepository.getStockByArgs({
          _id: new Types.ObjectId(item.stockId),
        });
        if (!stock) throw new Error('stock no encontrado');
        if (!stock.barcodeMandatory)
          throw new Error(
            `stock ${stock.sku} no tiene códigos de barras obligatorio configurado`,
          );
      }
      const stocks = await this.stockRepository.getStocksByArgs({
        _id: {
          $in: input.items.map((item) => new Types.ObjectId(item.stockId)),
        },
      });
      input.items.forEach((item) => {
        const stock = stocks.find(
          (stock) => stock.id.toString() === item.stockId.toString(),
        );
        if (!stock) throw new Error('stock no encontrado');
        if (!stock.barcodeMandatory) {
          throw new Error(
            `stock ${stock.sku} no tiene códigos de barras obligatorio configurado`,
          );
        }
        // Validation: Check if scanned barcodes exist in origin stock
        const invalidBarcodes = item.barCodes.filter(
          (barcode) => !stock.stockBarCodes.includes(barcode),
        );
        if (invalidBarcodes.length > 0) {
          throw new Error(
            `El código ${invalidBarcodes.join(', ')} no existe en el stock de origen del producto ${stock.sku}`,
          );
        }
      });
      const response = await this.stockMovementRepository.addBarCodes(
        input,
        session,
      );
      if (response.status === StatusEnum.ERROR) {
        return response;
      }

      await this.stockMovementRepository.tryToChangeProcessStockMovementReady(
        input.id,
        stocks.map((stock) => ({
          stockId: new Types.ObjectId(stock.id),
          barcodeMandatory: stock.barcodeMandatory,
        })),
        session,
      );
      const updatedStockMovementProccess =
        await this.stockMovementRepository.getStockMovementByArgs(
          {
            _id: input.id,
          },
          session,
        );
      await session.commitTransaction();
      session.endSession();
      return {
        data: updatedStockMovementProccess,
        status: StatusEnum.OK,
        message: 'movimiento de stock actualizado correctamente',
      };
    } catch (error) {
      console.error('🚀 addCodeBarStockMovement error:', error);
      await session.abortTransaction();
      session.endSession();
      return {
        status: StatusEnum.ERROR,
        message: error.message || 'Error al agregar código de barras al movimiento de stock',
        data: null,
      };
    }
  }

  async removeCodebarFromStockMovement(input: RemoveBarcodesStockMovementDto) {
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
      input.items.forEach((item) => {
        const stock = stocks.find(
          (stock) => stock.id.toString() === item.stockId.toString(),
        );
        if (!stock) throw new Error('stock no encontrado');
        if (!stock.barcodeMandatory)
          throw new Error(`stock ${stock.sku} no tiene códigos de barras`);
      });
      await this.stockMovementRepository.removeBarcodes(input);
      await this.stockMovementRepository.tryToChangeProcessStockMovementReady(
        input.id,
        stocks.map((stock) => ({
          stockId: new Types.ObjectId(stock.id),
        })),
      );
      const updatedStockMovementProccess =
        await this.stockMovementRepository.getStockMovementByArgs({
          _id: input.id,
        });
      return {
        data: updatedStockMovementProccess,
        status: StatusEnum.OK,
        message: 'movimiento de stock actualizado correctamente',
      };
    } catch (error) {
      return {
        status: StatusEnum.ERROR,
        message: error.message,
        data: null,
      };
    }
  }
  async addBatchOriginToStockMovement(input: AddBatchOriginToStockMovementDto) {
    const session = await this.connection.startSession();
    session.startTransaction();
    try {
      for (const item of input.items) {
        const stock = await this.stockRepository.getStockByArgs({
          _id: new Types.ObjectId(item.stockId),
        });
        if (!stock) throw new Error('stock no encontrado');
      }
      const stocks = await this.stockRepository.getStocksByArgs({
        _id: {
          $in: input.items.map((item) => new Types.ObjectId(item.stockId)),
        },
      });
      input.items.forEach((item) => {
        const stock = stocks.find(
          (stock) => stock.id.toString() === item.stockId.toString(),
        );
        if (!stock) throw new Error('stock no encontrado');
      });
      const response =
        await this.stockMovementRepository.addBatchOriginToStockMovement(
          {
            id: input.id,
            items: input.items.map((item) => ({
              ...item,
              stockQty: stocks
                .find(
                  (stock) => stock.id.toString() === item.stockId.toString(),
                )
                .batches.find(
                  (batch) =>
                    batch.id.toString() === item.batchIdOrigin.toString(),
                ).stockQty,
            })),
          },
          session,
        );
      if (response.status === StatusEnum.ERROR) {
        return response;
      }
      await this.stockMovementRepository.tryToChangeProcessStockMovementReady(
        input.id,
        stocks.map((stock) => ({
          stockId: new Types.ObjectId(stock.id),
        })),
        session,
      );
      await session.commitTransaction();
      session.endSession();
      return {
        data: response,
        status: StatusEnum.OK,
        message: 'movimiento de stock actualizado correctamente',
      };
    } catch (error) {
      await session.abortTransaction();
      session.endSession();
      return {
        status: StatusEnum.ERROR,
        message: error.message,
        data: null,
      };
    }
  }
  async removeBatchOriginFromStockMovement(
    input: RemoveBatchOriginFromStockMovementDto,
  ) {
    const session = await this.connection.startSession();
    session.startTransaction();
    try {
      const response =
        await this.stockMovementRepository.removeBatchOriginFromStockMovement(
          input,
          session,
        );
      if (!response.data) {
        return response;
      }
      await this.stockMovementRepository.tryToChangeProcessStockMovementReady(
        input.id,
        response.data.items.map((item) => ({
          stockId: new Types.ObjectId(item.stockId),
        })),
        session,
      );
      const updatedStockMovementProccess =
        await this.stockMovementRepository.getStockMovementByArgs(
          {
            _id: input.id,
          },
          session,
        );
      await session.commitTransaction();
      session.endSession();
      return {
        data: updatedStockMovementProccess,
        status: StatusEnum.OK,
        message: 'movimiento de stock actualizado correctamente',
      };
    } catch (error) {
      await session.abortTransaction();
      session.endSession();
      return {
        status: StatusEnum.ERROR,
        message: error.message,
        data: null,
      };
    }
  }

  async getStockMovementStatistics() {
    try {
      const [
        totalMovements,
        completedMovements,
        pendingMovements,
        inProgressMovements,
        movementsByWarehouse,
        movementsByMonth,
        totalItemsMoved,
        averageItemsPerMovement,
      ] = await Promise.all([
        // Total movements
        this.stockMovementRepository.getStockMovementsCount(),

        // Completed movements
        this.stockMovementRepository.getStockMovementsCount({
          isStockMoved: true,
        }),

        // Pending movements (not started)
        this.stockMovementRepository.getStockMovementsCount({
          isProcessStarted: false,
          isStockMoved: false,
        }),

        // In progress movements
        this.stockMovementRepository.getStockMovementsCount({
          isProcessStarted: true,
          isStockMoved: false,
        }),

        // Movements by warehouse
        this.stockMovementRepository.getStockMovementsByWarehouse(),

        // Movements by month (last 12 months)
        this.stockMovementRepository.getStockMovementsByMonth(),

        // Total items moved
        this.stockMovementRepository.getTotalItemsMoved(),

        // Average items per movement
        this.stockMovementRepository.getAverageItemsPerMovement(),
      ]);

      return {
        data: {
          totalMovements,
          completedMovements,
          pendingMovements,
          inProgressMovements,
          movementsByWarehouse,
          movementsByMonth,
          totalItemsMoved,
          averageItemsPerMovement,
        },
        status: StatusEnum.OK,
        message: 'estadísticas de movimientos obtenidas',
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
