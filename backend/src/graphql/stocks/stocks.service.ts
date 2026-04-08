import { Injectable } from '@nestjs/common';
import { WarehouseRepository } from 'src/database/warehouse/warehouse.repository';
import { StockRepository } from 'src/database/stock/stock.repository';
import {
  MovementOperationEnum,
  OutInvoiceMovementTypeEnum,
  ProductTypeEnum,
  StatusEnum,
  StockActionEnum,
} from 'src/common/enums';
import { PaginationInterface } from 'src/database/generic/pagination-dto.generic';
import { Connection, Types } from 'mongoose';
import { WarehouseTypeEnum } from 'src/common/enums';
import { InjectConnection } from '@nestjs/mongoose';
import { OutInvoiceRepository } from 'src/database/outInvoice/outInvoice.repository';
import { StockHistoryRepository } from 'src/database/stockHistory/stock-history.repository';
import { BsaleService } from 'src/bsale/bsale.service';
import { InInvoiceRepository } from 'src/database/inInvoice/inInvoice.repository';
import { StockReceptionRepository } from 'src/database/stockReception/stockReception.repository';
import { VariantRepository } from 'src/database/variant/variant.repository';
import { StockMovementRepository } from 'src/database/stockMovement/stockMovement.repository';
import {
  CreateWarehouseInput,
  UpdateWarehouseInput,
} from './dto/create-warehouse.input';
import { CreateStockInput } from 'src/database/stock/dtos/create-stock.dto';
import { v4 } from 'uuid';

interface IStockSummaryAddStockItem {
  productType: ProductTypeEnum.UNIT;
  barcodeMandatory: boolean;
  qtyBefore: number;
  qtyAfter: number;
  qtyMovment: number;
  stockBarcodesBeforeAdd: string[];
  stockBarcodesAfterAdd: string[];
  totalBarcodes: string[];
}

interface IStockSummary<T> {
  [name: string]: T;
}
@Injectable()
export class StocksService {
  constructor(
    private readonly stockRepository: StockRepository,
    private readonly warehouseRepository: WarehouseRepository,
    private readonly stockHistoryRepository: StockHistoryRepository,
    private readonly outInvoiceRepository: OutInvoiceRepository,
    private readonly bsaleService: BsaleService,
    private readonly inInvoiceRepository: InInvoiceRepository,
    private readonly stockReceptionRepository: StockReceptionRepository,
    private readonly variantRepository: VariantRepository,
    private readonly stockMovementRepository: StockMovementRepository,
    @InjectConnection() private readonly connection: Connection,
  ) { }

  async getStocks(inputPagination: PaginationInterface) {
    try {
      const stocks = await this.stockRepository.getStocks(inputPagination);
      return {
        ...stocks,
        status: StatusEnum.OK,
        message: 'stocks encontrados',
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
  async getWarehouses(inputPagination: PaginationInterface) {
    try {
      const warehouses =
        await this.warehouseRepository.getWarehouses(inputPagination);
      return {
        ...warehouses,
        status: StatusEnum.OK,
        message: 'almacenes encontrados',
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
  async getWarehouseById(id: Types.ObjectId) {
    const warehouse = await this.warehouseRepository.getWarehouseByArgs({
      _id: new Types.ObjectId(id),
    });
    if (!warehouse) throw new Error('almacen no encontrado');
    return {
      data: warehouse,
      status: StatusEnum.OK,
      message: 'almacen encontrado',
    };
  }
  async getStockById(id: Types.ObjectId) {
    try {
      const stock = await this.stockRepository.getStockByArgs({ _id: id });
      if (!stock) throw new Error('stock no encontrado');
      return {
        data: stock,
        status: StatusEnum.OK,
        message: 'stock encontrado',
      };
    } catch (error) {
      return {
        status: StatusEnum.ERROR,
        message: error.message,
        data: null,
      };
    }
  }
  async getStockByBarcode(barcode: string, warehouseId: Types.ObjectId = null) {
    try {
      const stocks = await this.stockRepository.getStocksByArgs(
        warehouseId
          ? {
            $or: [
              { stockBarCodes: { $regex: barcode, $options: 'i' } },
              { 'batches.batchBarcode': { $regex: barcode, $options: 'i' } },
              { 'batches.stockBarCodes': { $regex: barcode, $options: 'i' } },
            ],
            warehouseId: new Types.ObjectId(warehouseId),
          }
          : {
            $or: [
              { stockBarCodes: { $regex: new RegExp(`^${barcode}$`, 'i') } },
              {
                'batches.batchBarcode': {
                  $regex: new RegExp(`^${barcode}$`, 'i'),
                },
              },
              {
                'batches.stockBarCodes': {
                  $regex: new RegExp(`^${barcode}$`, 'i'),
                },
              },
            ],
          },
      );
      return {
        data: stocks,
        status: StatusEnum.OK,
        message: 'stocks encontrados',
      };
    } catch (error) {
      return {
        status: StatusEnum.ERROR,
        message: error.message,
        data: null,
      };
    }
  }
  async discountStockFromOutInvoice(outInvoiceId: Types.ObjectId) {
    const session = await this.connection.startSession();
    session.startTransaction();
    try {
      // validate invoice
      const outInvoice = await this.outInvoiceRepository.getOutInvoiceByArgs({
        _id: new Types.ObjectId(outInvoiceId),
        isStockDiscounted: false,
      });
      if (!outInvoice)
        throw new Error(
          'documento de salida para descontar stock no encontrado',
        );
      if (!outInvoice.isReadyToDiscountProcess)
        throw new Error(
          'documento de salida no esta lista para descontar stock',
        );
      // find and validate stocks
      const stocks = await this.stockRepository.getStocksByArgs({
        _id: {
          $in: outInvoice.items.map((item) => new Types.ObjectId(item.stockId)),
        },
      });
      // compare stocks and invoice items with barcodes
      for (const item of outInvoice.items) {
        const stock = stocks.find(
          (stock) => stock.id.toString() === item.stockId.toString(),
        );
        if (!stock) throw new Error(`stock ${item.sku} no encontrado`);
        if (item.movementType === OutInvoiceMovementTypeEnum.OUT_STOCK) {
          await this.stockRepository.updateStock(
            {
              id: item.stockId,
              qty: stock.qty - item.stockQty,
              stockBarCodes: stock.barcodeMandatory
                ? stock.stockBarCodes.filter(
                  (barcode) => !item.stockBarcodes.includes(barcode),
                )
                : [],
            },
            session,
          );
          await this.stockHistoryRepository.createStockHistory({
            action: StockActionEnum.OUT,
            barCodes: item.stockBarcodes,
            barCodesAfter: stock.stockBarCodes,
            barCodesBefore: stock.barcodeMandatory
              ? stock.stockBarCodes.map((barcode) => barcode)
              : [],
            stockId: item.stockId,
            qtyBefore: stock.qty,
            qtyAfter: stock.qty - item.stockQty,
            invoiceId: outInvoice.id,
            qtyMovment: item.stockQty,
            productType: ProductTypeEnum.UNIT,
            batchsBefore: [],
            batchsAfter: [],
            warehouseOriginId: null,
            warehouseDestinationId: null,
          });
        } else if (item.movementType === OutInvoiceMovementTypeEnum.OUT_BATCH) {
          const batchInstance = stock.batches.find(
            (batch) => batch.id.toString() === item.batchId.toString(),
          );
          if (!batchInstance) {
            // TODO: clear batch from out invoice and let out invoice not ready to discount process
            throw new Error(
              `el lote no esta en el stock de origen ${item.sku}`,
            );
          }
          await this.stockRepository.updateStock(
            {
              id: new Types.ObjectId(item.stockId),
              qty: stock.qty - item.stockQty,
              stockBarCodes: stock.barcodeMandatory
                ? [
                  ...stock.stockBarCodes.filter(
                    (barcode) =>
                      !batchInstance.stockBarCodes.includes(barcode),
                  ),
                ]
                : [],
              batches: [
                {
                  id: new Types.ObjectId(batchInstance.id),
                  delete: true,
                },
              ],
            },
            session,
          );
          await this.stockHistoryRepository.createStockHistory({
            action: StockActionEnum.OUT,
            barCodes: item.stockBarcodes,
            barCodesAfter: batchInstance.stockBarCodes,
            barCodesBefore: stock.barcodeMandatory
              ? batchInstance.stockBarCodes.map((barcode) => barcode)
              : [],
            stockId: item.stockId,
            qtyBefore: stock.qty,
            qtyAfter: stock.qty - item.stockQty,
            invoiceId: outInvoice.id,
            qtyMovment: item.stockQty,
            productType: ProductTypeEnum.UNIT,
            batchsBefore: [batchInstance.batchBarcode],
            batchsAfter: [
              ...stock.batches
                .map((bat) => bat.batchBarcode)
                .filter((bat) => bat !== batchInstance.batchBarcode),
            ],
            warehouseOriginId: null,
            warehouseDestinationId: null,
          });
        } else if (
          item.movementType === OutInvoiceMovementTypeEnum.OUT_STOCK_BATCH
        ) {
          const batchInstance = stock.batches.find(
            (batch) => batch.id.toString() === item.batchId.toString(),
          );
          if (!batchInstance) {
            // TODO: clear batch from out invoice and let out invoice not ready to discount process
            throw new Error(
              `el lote no esta en el stock de origen ${item.sku}`,
            );
          }
          await this.stockRepository.updateStock(
            {
              id: new Types.ObjectId(item.stockId),
              qty: stock.qty - item.stockQty,
              stockBarCodes: stock.barcodeMandatory
                ? [
                  ...stock.stockBarCodes.filter(
                    (barcode) => !item.stockBarcodes.includes(barcode),
                  ),
                ]
                : [],
              batches: [
                {
                  id: new Types.ObjectId(batchInstance.id),
                  stockQty: batchInstance.stockQty - item.stockQty,
                  stockBarCodes: item.barcodeMandatory
                    ? [
                      ...batchInstance.stockBarCodes.filter(
                        (barcode) => !item.stockBarcodes.includes(barcode),
                      ),
                    ]
                    : [],
                  delete: false,
                },
              ],
            },
            session,
          );
        }
        // create stock history
        await this.stockHistoryRepository.createStockHistory(
          {
            action: StockActionEnum.OUT,
            warehouseOriginId: null,
            warehouseDestinationId: null,
            barCodes: item.barcodeMandatory ? item.stockBarcodes : [],
            barCodesAfter: stock.barcodeMandatory
              ? [
                ...stock.stockBarCodes.filter(
                  (barcode) => !item.stockBarcodes.includes(barcode),
                ),
              ]
              : [],
            barCodesBefore: stock.barcodeMandatory
              ? stock.stockBarCodes.map((barcode) => barcode)
              : [],
            stockId: new Types.ObjectId(stock.id),
            qtyBefore: stock.qty,
            qtyAfter: stock.qty - item.stockQty,
            invoiceId: '',
            qtyMovment: item.stockQty,
            productType: item.productType,
            batchsBefore:
              item.movementType === OutInvoiceMovementTypeEnum.OUT_BATCH
                ? [...stock.batches.map((bat) => bat.batchBarcode)]
                : [],
            batchsAfter:
              item.movementType === OutInvoiceMovementTypeEnum.OUT_BATCH
                ? [
                  ...stock.batches
                    .filter(
                      (batch) =>
                        batch.id.toString() !== item.batchId.toString(),
                    )
                    .map((batch) => batch.batchBarcode),
                ]
                : [],
          },
          session,
        );
        // remove invoice barcodes from another records
        await this.outInvoiceRepository.removeBarcodesFromOutInvoices(
          [
            ...item.stockBarcodes,
            ...(item.movementType === OutInvoiceMovementTypeEnum.OUT_BATCH
              ? [
                ...stock.batches
                  .filter(
                    (batch) =>
                      batch.id.toString() === item.batchId.toString(),
                  )
                  .map((batch) => batch.batchBarcode),
              ]
              : []),
          ],
          [outInvoice.id],
          session,
        );
        if (item.batchId) {
          await this.outInvoiceRepository.removeBatchOriginFromOutInvoices(
            [item.batchId],
            [outInvoice.id],
            session,
          );
          const batchInstance = stock.batches.find(
            (batch) => batch.id.toString() === item.batchId.toString(),
          );
          await this.stockReceptionRepository.removeBatchBarcodeFromStockReception(
            [
              ...(item.productType === ProductTypeEnum.BATCH
                ? batchInstance.batchBarcode
                  ? [batchInstance.batchBarcode]
                  : []
                : []),
            ],
            [],
            session,
          );
          await this.stockMovementRepository.removeBatchBarcodeFromStockMovement(
            [new Types.ObjectId(batchInstance.id)],
            [],
            session,
          );
        }
        await this.stockMovementRepository.removeBarcodesFromStockMovement(
          [...item.stockBarcodes],
          [],
          session,
        );
        await this.stockReceptionRepository.removeBarcodesFromStockReception(
          [...item.stockBarcodes],
          [],
          session,
        );
      }

      // update invoice status
      const updatedInvoice =
        await this.outInvoiceRepository.discountStockFromOutInvoice(
          outInvoice.id,
          session,
        );

      if (!updatedInvoice)
        throw new Error('error al descontar stock de documento de salida');

      await session.commitTransaction();
      session.endSession();
      return {
        status: StatusEnum.OK,
        message: 'stock descontado de documento de salida',
        data: updatedInvoice,
      };
    } catch (error) {
      console.log(
        '🚀 ~ file: stocks.service.ts:197 ~ StocksService ~ discountStockFromOutInvoice ~ error:',
        error,
      );
      await session.abortTransaction();
      session.endSession();
      return {
        status: StatusEnum.ERROR,
        message: error.message,
        data: null,
      };
    }
  }
  async addStockFromInInvoice(inInvoiceId: Types.ObjectId) {
    const session = await this.connection.startSession();
    session.startTransaction();
    try {
      // validate invoice
      const invoice = await this.inInvoiceRepository.getInvoiceByArgs({
        _id: new Types.ObjectId(inInvoiceId),
        isStockAdded: false,
      });
      if (!invoice) throw new Error('factura para agregar stock no encontrada');
      if (!invoice.isReadyToAddToStockProcess)
        throw new Error('factura no esta lista para agregar stock');
      // find and validate stocks
      const stocks = await this.stockRepository.getStocksByArgs({
        _id: {
          $in: invoice.items.map((item) => new Types.ObjectId(item.stockId)),
        },
      });
      const itemsSummary: IStockSummary<IStockSummaryAddStockItem> = {};
      // compare stocks and invoice items with barcodes
      for (const item of invoice.items) {
        const stock = stocks.find(
          (stock) => stock.id.toString() === item.stockId.toString(),
        );
        if (!stock) throw new Error(`stock ${item.sku} no encontrado`);
        const stockBarCodes = stock.stockBarCodes.map((barcode) => barcode);
        const invoiceBarcodes = item.barCodes.map((barcode) => barcode);
        const isEveryInvoiceBarcodeIsNotIncludedInStockBarcode =
          invoiceBarcodes.every((barcode) => !stockBarCodes.includes(barcode));
        if (!isEveryInvoiceBarcodeIsNotIncludedInStockBarcode)
          throw new Error(
            `el barcode de la factura con el sku ${item.sku}  esta incluido en el stock actual`,
          );
        itemsSummary[item.stockId.toString()] = {
          qtyBefore: stock.qty,
          qtyAfter: stock.qty + item.qty,
          qtyMovment: item.qty,
          totalBarcodes: invoiceBarcodes,
          stockBarcodesBeforeAdd: stockBarCodes,
          stockBarcodesAfterAdd: [...stockBarCodes, ...invoiceBarcodes],
          productType: ProductTypeEnum.UNIT,
          barcodeMandatory: stock.barcodeMandatory,
        };
      }
      // update invoice status
      const updatedInvoice =
        await this.inInvoiceRepository.addInvoiceStocksToStock(
          invoice.id,
          session,
        );

      if (!updatedInvoice) throw new Error('error al agregar stock de factura');
      // discount stock and barcodes
      for (const stockId in itemsSummary) {
        await this.stockRepository.updateStock(
          {
            id: stockId,
            qty: itemsSummary[stockId].qtyAfter,
            stockBarCodes: itemsSummary[stockId].stockBarcodesAfterAdd,
          },
          session,
        );
        // remove invoice barcodes from another invoices
        await this.outInvoiceRepository.removeBarcodesFromOutInvoices(
          itemsSummary[stockId].totalBarcodes,
          [invoice.id],
          session,
        );
        await this.inInvoiceRepository.removeBarcodesFromInInvoices(
          itemsSummary[stockId].totalBarcodes,
          session,
        );
        // create stock history
        await this.stockHistoryRepository.createStockHistory(
          {
            action: StockActionEnum.IN,
            barCodes: itemsSummary[stockId].totalBarcodes,
            barCodesAfter: itemsSummary[stockId].stockBarcodesAfterAdd,
            barCodesBefore: itemsSummary[stockId].stockBarcodesBeforeAdd,
            stockId: stockId,
            qtyBefore: itemsSummary[stockId].qtyBefore,
            qtyAfter: itemsSummary[stockId].qtyAfter,
            invoiceId: invoice.idBsale,
            qtyMovment: itemsSummary[stockId].qtyMovment,
            productType: ProductTypeEnum.UNIT,
            batchsBefore: [],
            batchsAfter: [],
            warehouseOriginId: null,
            warehouseDestinationId: null,
          },
          session,
        );
      }
      await session.commitTransaction();
      session.endSession();
      return {
        status: StatusEnum.OK,
        message: 'stock agregado de factura de entrada correctamente',
        data: updatedInvoice,
      };
    } catch (error) {
      console.log(
        '🚀 ~ file: stocks.service.ts:313 ~ StocksService ~ addtockFromInInvoice ~ error:',
        error,
      );
      await session.abortTransaction();
      session.endSession();
      return {
        status: StatusEnum.ERROR,
        message: error.message,
        data: null,
      };
    }
  }
  async addStockFromStockReception(stockReceptionId: Types.ObjectId) {
    const session = await this.connection.startSession();
    session.startTransaction();
    try {
      // validate invoice
      const stockReception =
        await this.stockReceptionRepository.getStockReceptionByArgs({
          _id: new Types.ObjectId(stockReceptionId),
          isStockAdded: false,
        });
      if (!stockReception)
        throw new Error('recepcion de stock para agregar stock no encontrada');
      if (!stockReception.isReadyToAddToStockProcess)
        throw new Error('ecepcion de stock no esta lista para agregar stock');
      const warehouse = await this.warehouseRepository.getWarehouseByArgs({
        _id: new Types.ObjectId(stockReception.warehouseId),
      });
      if (!warehouse) throw new Error('almacen no encontrado');
      // compare stocks and invoice items with barcodes
      for await (const item of stockReception.items) {
        const stock = await this.stockRepository.getStockByArgs(
          {
            _id: new Types.ObjectId(item.stockId),
          },
          session,
        );
        console.log(
          '🚀 ~ stocks.service.ts:408 ~ StocksService ~ addStockFromStockReception ~ stock:',
          stock,
        );
        if (!stock) throw new Error(`stock ${item.sku} no encontrado`);
        if (item.productType === ProductTypeEnum.UNIT) {
          if (stock.barcodeMandatory) {
            const stockBarCodes = stock.stockBarCodes.map((barcode) => barcode);
            const stockReceptionBarcodes = item.stockBarcodes.map(
              (barcode) => barcode,
            );
            const isEveryStockReceptionBarcodeIsNotIncludedInStockBarcode =
              stockReceptionBarcodes.every(
                (barcode) => !stockBarCodes.includes(barcode),
              );
            if (!isEveryStockReceptionBarcodeIsNotIncludedInStockBarcode)
              throw new Error(
                `el barcode de la recepcion de stock con el sku ${item.sku}  esta incluido en el stock actual`,
              );
            await this.stockRepository.updateStock(
              {
                id: item.stockId,
                qty: stock.qty + item.stockQty,
                stockBarCodes: [...stockBarCodes, ...stockReceptionBarcodes],
              },
              session,
            );
          } else {
            await this.stockRepository.updateStock(
              {
                id: item.stockId,
                qty: stock.qty + item.stockQty,
                stockBarCodes: [],
              },
              session,
            );
          }
        } else if (item.productType === ProductTypeEnum.BATCH) {
          await this.stockRepository.updateStock(
            {
              id: item.stockId,
              qty: stock.qty + item.stockQty,
              stockBarCodes: stock.barcodeMandatory
                ? [
                  ...stock.stockBarCodes.map((barcode) => barcode),
                  ...item.stockBarcodes.map((barcode) => barcode),
                ]
                : [],
              batches: [
                {
                  batchBarcode: item.batchBarcode,
                  stockQty: item.stockQty,
                  stockBarCodes: stock.barcodeMandatory
                    ? [...item.stockBarcodes.map((barcode) => barcode)]
                    : [],
                  height: item.height,
                  length: item.length,
                  width: item.width,
                  weight: item.weight,
                },
              ],
            },
            session,
          );
        }
        // create stock history
        await this.stockHistoryRepository.createStockHistory(
          {
            action: StockActionEnum.IN,
            barCodes: item.stockBarcodes,
            barCodesAfter: stock.barcodeMandatory
              ? [
                ...stock.stockBarCodes.map((barcode) => barcode),
                ...item.stockBarcodes.map((barcode) => barcode),
              ]
              : [],
            barCodesBefore: stock.barcodeMandatory
              ? stock.stockBarCodes.map((barcode) => barcode)
              : [],
            stockId: new Types.ObjectId(stock.id),
            qtyBefore: stock.qty,
            qtyAfter: stock.qty + item.stockQty,
            invoiceId: stockReception.externalId || null,
            qtyMovment: item.stockQty,
            productType: item.productType,
            batchsBefore:
              item.productType === ProductTypeEnum.BATCH
                ? [...stock.batches.map((bat) => bat.batchBarcode)]
                : [],
            batchsAfter:
              item.productType === ProductTypeEnum.BATCH
                ? [
                  ...stock.batches.map((bat) => bat.batchBarcode),
                  item.batchBarcode,
                ]
                : [],
            warehouseOriginId: null,
            warehouseDestinationId: new Types.ObjectId(warehouse.id),
          },
          session,
        );
        // remove invoice barcodes from another records
        await this.outInvoiceRepository.removeBarcodesFromOutInvoices(
          [
            ...item.stockBarcodes,
            ...(item.productType === ProductTypeEnum.BATCH
              ? [item.batchBarcode]
              : []),
          ],
          [],
          session,
        );
        await this.inInvoiceRepository.removeBarcodesFromInInvoices(
          [
            ...item.stockBarcodes,
            ...(item.productType === ProductTypeEnum.BATCH
              ? [item.batchBarcode]
              : []),
          ],
          session,
        );
        await this.stockReceptionRepository.removeBarcodesFromStockReception(
          [
            ...item.stockBarcodes,
            ...(item.productType === ProductTypeEnum.BATCH
              ? [item.batchBarcode]
              : []),
          ],
          [new Types.ObjectId(stockReception.id)],
          session,
        );
        await this.stockReceptionRepository.removeBatchBarcodeFromStockReception(
          [
            ...stockReception.items
              .filter((item) => item.batchBarcode)
              .map((item) => item.batchBarcode),
          ],
          [new Types.ObjectId(stockReception.id)],
          session,
        );
      }
      // update invoice status
      const updatedStockReception =
        await this.stockReceptionRepository.addStockReceptionStocksToStock(
          stockReception.id,
          session,
        );

      if (!updatedStockReception)
        throw new Error('error al agregar stock de factura');

      await session.commitTransaction();
      session.endSession();
      return {
        status: StatusEnum.OK,
        message: 'recepcion de stock agregada correctamente',
        data: updatedStockReception,
      };
    } catch (error) {
      console.log(
        '🚀 ~ file: stocks.service.ts:313 ~ StocksService ~ addtockFromStockReception ~ error:',
        error,
      );
      await session.abortTransaction();
      session.endSession();
      return {
        status: StatusEnum.ERROR,
        message: error.message,
        data: null,
      };
    }
  }
  async addStockFromStockMovement(stockMovementId: Types.ObjectId) {
    const session = await this.connection.startSession();
    session.startTransaction();
    try {
      // validate invoice
      const stockMovement =
        await this.stockMovementRepository.getStockMovementByArgs({
          _id: new Types.ObjectId(stockMovementId),
          isStockMoved: false,
        });
      if (!stockMovement)
        throw new Error('movimiento de stock para agregar stock no encontrada');
      if (!stockMovement.isReadyToMoveStockProcess)
        throw new Error('movimiento de stock no esta lista para agregar stock');
      const warehouseOrigin = await this.warehouseRepository.getWarehouseByArgs(
        {
          _id: new Types.ObjectId(stockMovement.warehouseOriginId),
        },
      );
      const warehouseDestination =
        await this.warehouseRepository.getWarehouseByArgs({
          _id: new Types.ObjectId(stockMovement.warehouseDestinationId),
        });
      if (!warehouseOrigin) throw new Error('almacen de origen no encontrado');
      if (!warehouseDestination)
        throw new Error('almacen de destino no encontrado');
      // compare stocks and invoice items with barcodes
      for (const item of stockMovement.items) {
        const stock = await this.stockRepository.getStockByArgs(
          {
            _id: new Types.ObjectId(item.stockId),
          },
          session,
        );
        const stockDestination = await this.stockRepository.getStockByArgs(
          {
            warehouseId: new Types.ObjectId(warehouseDestination.id),
            sku: item.sku,
          },
          session,
        );
        if (!stockDestination)
          throw new Error(`stock destino ${item.sku} no encontrado`);
        if (!stock) throw new Error(`stock ${item.sku} no encontrado`);
        if (item.movementOperation === MovementOperationEnum.MOVE_STOCKS) {
          // validate qtys
          if (stock.qty < item.stockQty) {
            throw new Error(
              `el stock ${item.sku} no tiene suficiente stock para mover ${item.stockQty}`,
            );
          }
          if (stock.barcodeMandatory) {
            const stockOriginBarCodes = stock.stockBarCodes.map(
              (barcode) => barcode,
            );
            const stockMovementBarcodes = item.stockBarcodes.map(
              (barcode) => barcode,
            );
            const isStockMovementBarcodesInStockOrigin =
              stockMovementBarcodes.every((barcode) =>
                stockOriginBarCodes.includes(barcode),
              );
            if (!isStockMovementBarcodesInStockOrigin) {
              await this.stockMovementRepository.tryToChangeProcessStockMovementReady(
                new Types.ObjectId(stockMovement.id),
                stockMovement.items.map((item) => ({
                  stockId: new Types.ObjectId(item.stockId),
                })),
              );
              throw new Error(
                `el barcode de la recepcion de stock con el sku ${item.sku} no esta incluido en el stock a mover`,
              );
            }
            if (item.stockQty !== stockMovementBarcodes.length) {
              await this.stockMovementRepository.tryToChangeProcessStockMovementReady(
                new Types.ObjectId(stockMovement.id),
                stockMovement.items.map((item) => ({
                  stockId: new Types.ObjectId(item.stockId),
                })),
              );
              throw new Error(
                `el stock ${item.sku} no tiene suficiente stock para mover ${item.stockQty}`,
              );
            }
            // update stock origin
            await this.stockRepository.updateStock(
              {
                id: item.stockId,
                qty: stock.qty - item.stockQty,
                stockBarCodes: stockOriginBarCodes.filter(
                  (barcode) => !stockMovementBarcodes.includes(barcode),
                ),
              },
              session,
            );
            // update stock destination
            await this.stockRepository.updateStock(
              {
                id: stockDestination.id,
                qty: stockDestination.qty + item.stockQty,
                stockBarCodes: [
                  ...stockDestination.stockBarCodes,
                  ...stockMovementBarcodes,
                ],
              },
              session,
            );
          } else {
            // update stock origin
            await this.stockRepository.updateStock(
              {
                id: new Types.ObjectId(item.stockId),
                qty: stock.qty - item.stockQty,
              },
              session,
            );
            // update stock destination
            const updatedStockDestination =
              await this.stockRepository.updateStock(
                {
                  id: new Types.ObjectId(stockDestination.id),
                  qty: stockDestination.qty + item.stockQty,
                },
                session,
              );
            console.log(
              '🚀 ~ stocks.service.ts:711 ~ StocksService ~ addStockFromStockMovement ~ updatedStockDestination:',
              updatedStockDestination,
            );
          }
        } else if (item.productType === ProductTypeEnum.BATCH) {
          if (!item.batchIdOrigin) {
            await this.stockMovementRepository.tryToChangeProcessStockMovementReady(
              new Types.ObjectId(stockMovement.id),
              stockMovement.items.map((item) => ({
                stockId: new Types.ObjectId(item.stockId),
              })),
            );
            throw new Error(
              `el lote no esta en el stock de origen ${item.sku}`,
            );
          }
          const batchInstance = stock.batches.find(
            (batch) => batch.id.toString() === item.batchIdOrigin.toString(),
          );
          if (!batchInstance) {
            throw new Error(
              `el lote no esta en el stock de origen ${item.sku}`,
            );
          }
          // update stock origin
          const remainingQty = batchInstance.stockQty - item.stockQty;
          await this.stockRepository.updateStock(
            {
              id: new Types.ObjectId(item.stockId),
              qty: stock.qty - item.stockQty,
              stockBarCodes: stock.barcodeMandatory
                ? [
                  ...stock.stockBarCodes.filter(
                    (barcode) =>
                      !batchInstance.stockBarCodes.includes(barcode),
                  ),
                ]
                : [],
              batches: [
                {
                  id: new Types.ObjectId(batchInstance.id),
                  stockQty: remainingQty,
                  delete: remainingQty <= 0,
                },
              ],
            },
            session,
          );
          // update stock destination
          await this.stockRepository.updateStock({
            id: new Types.ObjectId(stockDestination.id),
            alertStock: stockDestination.alertStock,
            qty: stockDestination.qty + item.stockQty,
            sku: stockDestination.sku,
            externalQuantity: stockDestination.externalQuantity,
            externalQuantityReserved: stockDestination.externalQuantityReserved,
            externalQuantityAvailable:
              stockDestination.externalQuantityAvailable,
            externalQuantityLastUpdated:
              stockDestination.externalQuantityLastUpdated,
            status: stockDestination.status,
            stockBarCodes: stockDestination.barcodeMandatory
              ? [
                ...stockDestination.stockBarCodes,
                ...batchInstance.stockBarCodes,
              ]
              : [],
            batches: [
              {
                id: new Types.ObjectId(), // Generate new ID for the moved portion
                batchBarcode: batchInstance.batchBarcode,
                stockQty: item.stockQty, // Use the MOVED quantity
                stockBarCodes: batchInstance.stockBarCodes || [],
                height: batchInstance.height,
                length: batchInstance.length,
                width: batchInstance.width,
                weight: batchInstance.weight,
                delete: false,
              },
            ],
          });
        } else {
          throw new Error(
            `el producto ${item.sku} no es un producto unitario o lote`,
          );
        }
        // create stock history for stock origin
        await this.stockHistoryRepository.createStockHistory(
          {
            action: StockActionEnum.OUT,
            warehouseOriginId: new Types.ObjectId(warehouseOrigin.id),
            warehouseDestinationId: new Types.ObjectId(warehouseDestination.id),
            barCodes: item.barcodeMandatory ? item.stockBarcodes : [],
            barCodesAfter: stock.barcodeMandatory
              ? [
                ...stock.stockBarCodes.filter(
                  (barcode) => !item.stockBarcodes.includes(barcode),
                ),
              ]
              : [],
            barCodesBefore: stock.barcodeMandatory
              ? stock.stockBarCodes.map((barcode) => barcode)
              : [],
            stockId: new Types.ObjectId(stock.id),
            qtyBefore: stock.qty,
            qtyAfter: stock.qty - item.stockQty,
            invoiceId: '',
            qtyMovment: item.stockQty,
            productType: item.productType,
            batchsBefore:
              item.productType === ProductTypeEnum.BATCH
                ? [...stock.batches.map((bat) => bat.batchBarcode)]
                : [],
            batchsAfter:
              item.productType === ProductTypeEnum.BATCH
                ? [
                  ...stock.batches
                    .filter(
                      (batch) =>
                        batch.id.toString() !== item.batchIdOrigin.toString(),
                    )
                    .map((batch) => batch.batchBarcode),
                ]
                : [],
          },
          session,
        );
        // create stock history for stock destination
        await this.stockHistoryRepository.createStockHistory(
          {
            action: StockActionEnum.IN,
            warehouseOriginId: new Types.ObjectId(warehouseOrigin.id),
            warehouseDestinationId: new Types.ObjectId(warehouseDestination.id),
            barCodes: item.barcodeMandatory ? item.stockBarcodes : [],
            barCodesAfter: item.barcodeMandatory
              ? [...stockDestination.stockBarCodes, ...item.stockBarcodes]
              : [],
            barCodesBefore: stockDestination.barcodeMandatory
              ? stockDestination.stockBarCodes.map((barcode) => barcode)
              : [],
            stockId: new Types.ObjectId(stockDestination.id),
            qtyBefore: stockDestination.qty,
            qtyAfter: stockDestination.qty + item.stockQty,
            invoiceId: '',
            qtyMovment: item.stockQty,
            productType: item.productType,
            batchsBefore:
              item.productType === ProductTypeEnum.BATCH
                ? [...stockDestination.batches.map((bat) => bat.batchBarcode)]
                : [],
            batchsAfter:
              item.productType === ProductTypeEnum.BATCH
                ? [
                  ...stockDestination.batches.map(
                    (batch) => batch.batchBarcode,
                  ),
                  ...stock.batches
                    .filter(
                      (batch) =>
                        batch.id.toString() === item.batchIdOrigin.toString(),
                    )
                    .map((batch) => batch.batchBarcode),
                ]
                : [],
          },
          session,
        );
        // remove invoice barcodes from another records
        await this.outInvoiceRepository.removeBarcodesFromOutInvoices(
          [
            ...item.stockBarcodes,
            ...(item.productType === ProductTypeEnum.BATCH
              ? [
                ...stock.batches
                  .filter(
                    (batch) =>
                      batch.id.toString() === item.batchIdOrigin.toString(),
                  )
                  .map((batch) => batch.batchBarcode),
              ]
              : []),
          ],
          [],
          session,
        );
        await this.inInvoiceRepository.removeBarcodesFromInInvoices(
          [
            ...item.stockBarcodes,
            ...(item.productType === ProductTypeEnum.BATCH
              ? [
                ...stock.batches
                  .filter(
                    (batch) =>
                      batch.id.toString() === item.batchIdOrigin.toString(),
                  )
                  .map((batch) => batch.batchBarcode),
              ]
              : []),
          ],
          session,
        );
        await this.stockReceptionRepository.removeBarcodesFromStockReception(
          [...item.stockBarcodes],
          [],
          session,
        );
        const batchInstance = stock.batches.find(
          (batch) => batch.id.toString() === item.batchIdOrigin.toString(),
        );
        await this.stockReceptionRepository.removeBatchBarcodeFromStockReception(
          [
            ...(item.productType === ProductTypeEnum.BATCH
              ? batchInstance.batchBarcode
                ? [batchInstance.batchBarcode]
                : []
              : []),
          ],
          [],
          session,
        );
      }
      // update invoice status
      const updatedStockMovement =
        await this.stockMovementRepository.addStockMovementStocksToStock(
          stockMovement.id,
          session,
        );

      if (!updatedStockMovement) throw new Error('error al mover stock');

      await session.commitTransaction();
      session.endSession();
      return {
        status: StatusEnum.OK,
        message: 'stock movido correctamente',
        data: updatedStockMovement,
      };
    } catch (error) {
      console.log(
        '🚀 ~ file: stocks.service.ts:313 ~ StocksService ~ addtockFromStockReception ~ error:',
        error,
      );
      await session.abortTransaction();
      session.endSession();
      return {
        status: StatusEnum.ERROR,
        message: error.message,
        data: null,
      };
    }
  }
  async getStocksHistory(inputPagination: PaginationInterface) {
    try {
      const stocksHistory =
        await this.stockHistoryRepository.getStockHistories(inputPagination);
      return {
        ...stocksHistory,
        status: StatusEnum.OK,
        message: 'stocks history encontrados',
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
  async getStockHistoryById(id: Types.ObjectId) {
    try {
      const stockHistory =
        await this.stockHistoryRepository.getStockHistoryByArgs({
          _id: new Types.ObjectId(id),
        });
      if (!stockHistory) throw new Error('stock no encontrado');
      return {
        data: stockHistory,
        status: StatusEnum.OK,
        message: 'stock history encontrado',
      };
    } catch (error) {
      return {
        status: StatusEnum.ERROR,
        message: error.message,
        data: null,
      };
    }
  }
  async syncExternalStock(id: Types.ObjectId) {
    try {
      const stockSync = await this.bsaleService.syncStockBsale(id);
      if (!stockSync.data) throw new Error(stockSync.message);
      return stockSync;
    } catch (error) {
      return {
        status: StatusEnum.ERROR,
        message: error.message,
        data: null,
      };
    }
  }
  async getProductById(id: Types.ObjectId) {
    try {
      const product = await this.variantRepository.getVariantByArgs({
        _id: new Types.ObjectId(id),
      });
      return {
        data: product,
        status: StatusEnum.OK,
        message: 'producto encontrado',
      };
    } catch (error) {
      return {
        status: StatusEnum.ERROR,
        message: error.message,
        data: null,
      };
    }
  }

  async createWarehouse(input: CreateWarehouseInput) {
    try {
      // Generar código para validación
      const generatedCode =
        input.code || input.name.trim().toLowerCase().replace(/\s+/g, '-');

      // Verificar si ya existe un warehouse con el mismo código
      const existingWarehouse =
        await this.warehouseRepository.getWarehouseByArgs({
          code: generatedCode,
        });

      if (existingWarehouse) {
        return {
          status: StatusEnum.ERROR,
          message: `El warehouse con código ${generatedCode} ya existe`,
          data: null,
        };
      }

      // Crear el warehouse con valores por defecto
      const warehouseData = {
        ...input,
        code: generatedCode,
        officeId: input.officeId || 'default-office',
        warehouseType: input.warehouseType || WarehouseTypeEnum.SALES,
      };
      const warehouse =
        await this.warehouseRepository.createWarehouse(warehouseData);

      if (!warehouse) {
        throw new Error('Error al crear el warehouse');
      }

      // Obtener todos los productos (variants) activos
      const allVariants = await this.variantRepository.getAllVariants();

      // Crear stock inicial para cada producto en este warehouse
      const stocksToCreate: CreateStockInput[] = [];

      for (const variant of allVariants) {
        const stock: CreateStockInput = {
          code: v4(),
          sku: variant.code,
          warehouseId: warehouse._id,
          variantId: variant._id,
          alertStock: 0,
          externalQuantity: 0,
          externalQuantityAvailable: 0,
          externalQuantityReserved: 0,
          externalQuantityLastUpdated: new Date(),
          qty: 0,
          status: true,
          productType: variant.productType,
          barcodeMandatory: variant.barcodeMandatory,
        };
        stocksToCreate.push(stock);
      }

      // Crear todos los stocks en batch
      if (stocksToCreate.length > 0) {
        for (const stock of stocksToCreate) {
          await this.stockRepository.createStock(stock);
        }
      }

      return {
        data: warehouse,
        status: StatusEnum.OK,
        message: `Warehouse creado exitosamente con ${stocksToCreate.length} stocks iniciales`,
      };
    } catch (error) {
      return {
        status: StatusEnum.ERROR,
        message: error.message,
        data: null,
      };
    }
  }

  async updateWarehouse(id: Types.ObjectId, input: UpdateWarehouseInput) {
    try {
      // Verificar que el warehouse existe
      const existingWarehouse =
        await this.warehouseRepository.getWarehouseById(id);

      if (!existingWarehouse) {
        return {
          status: StatusEnum.ERROR,
          message: 'Warehouse no encontrado',
          data: null,
        };
      }

      // Si se está cambiando el código, verificar que no exista otro con el mismo código
      if (input.code && input.code !== existingWarehouse.code) {
        const warehouseWithSameCode =
          await this.warehouseRepository.getWarehouseByArgs({
            code: input.code,
          });

        if (warehouseWithSameCode) {
          return {
            status: StatusEnum.ERROR,
            message: `Ya existe un warehouse con el código ${input.code}`,
            data: null,
          };
        }
      }

      // Actualizar el warehouse
      const updatedWarehouse = await this.warehouseRepository.updateWarehouse(
        id.toString(),
        input,
      );

      if (!updatedWarehouse) {
        throw new Error('Error al actualizar el warehouse');
      }

      return {
        data: updatedWarehouse,
        status: StatusEnum.OK,
        message: 'Warehouse actualizado correctamente',
      };
    } catch (error) {
      return {
        status: StatusEnum.ERROR,
        message: error.message,
        data: null,
      };
    }
  }
  async countStocksInWarehouse(warehouseId: Types.ObjectId) {
    return this.stockRepository.countStocks({
      warehouseId: new Types.ObjectId(warehouseId),
      qty: { $gt: 0 },
    });
  }
}
