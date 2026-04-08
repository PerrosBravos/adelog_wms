import { ClientSession, Model, Types } from 'mongoose';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { EntityRepository } from '../generic/base.generic';
import { PaginationInterface } from '../generic/pagination-dto.generic';
import { CreateOutInvoiceInput } from './dtos/create-out-invoice.dto';
import { OutInvoiceDocument, OutInvoice } from './outInvoice.model';
import { UpdateOutInvoiceInput } from './dtos/update-out-invoice.dto';
import { AddBarcodesOutInvoiceDto } from './dtos/add-bar-codes.dto';
import { RemoveBarcodesOutInvoiceDto } from './dtos/remove-bar-codes.dto';
import { AddBatchOriginToOutInvoiceInput } from 'src/graphql/outInvoices/dto/add-batch-origin.input';
import { RemoveBatchOriginFromOutInvoiceInput } from 'src/graphql/outInvoices/dto/remove-batch-origin.input';
import {
  OutInvoiceMovementTypeEnum,
  ProductTypeEnum,
  StatusEnum,
} from 'src/common/enums';

@Injectable()
export class OutInvoiceRepository extends EntityRepository<OutInvoiceDocument> {
  constructor(
    @InjectModel(OutInvoice.name)
    private outInvoiceModel: Model<OutInvoiceDocument>,
  ) {
    super(outInvoiceModel);
  }

  async getOutInvoiceByArgs(args: object, session?: ClientSession) {
    const invoice = await this.findOne(
      {
        ...args,
        deleted: false,
      },
      {},
      session,
    );
    return invoice || null;
  }

  async createInvoice(invoiceInput: CreateOutInvoiceInput) {
    const createdStock = new this.outInvoiceModel({
      ...invoiceInput,
      warehouseId: new Types.ObjectId(invoiceInput.warehouseId),
    });
    return await createdStock.save();
  }

  async updateOutInvoice(invoiceInput: UpdateOutInvoiceInput) {
    const invoiceUpdated = await this.outInvoiceModel.updateOne(
      {
        _id: invoiceInput.id,
        deleted: false,
      },
      {
        $set: {
          ...invoiceInput,
        },
      },
      {
        returnDocument: 'after',
      },
    );
    return invoiceUpdated;
  }

  async getOutInvoices(inputPagination: PaginationInterface) {
    const invoices = await this.getAllPaginated(inputPagination);
    return invoices;
  }

  async tryToChangeProcessOutInvoiceReady(
    invoiceId: Types.ObjectId,
    stocks: { stockId: Types.ObjectId }[],
    session?: ClientSession,
  ) {
    const outInvoice = await this.getOutInvoiceByArgs(
      {
        _id: invoiceId,
        isStockDiscounted: false,
      },
      session,
    );
    if (!outInvoice) return null;
    for (const item of outInvoice.items) {
      const stock = stocks.find(
        (stock) => stock.stockId.toString() === item.stockId.toString(),
      );
      if (!stock) {
        continue;
      }
      switch (item.movementType) {
        case OutInvoiceMovementTypeEnum.OUT_STOCK:
          if (item.barcodeMandatory) {
            if (item.stockBarcodes.length === item.stockQty) {
              item.isReadyToDiscountProcess = true;
            } else {
              item.isReadyToDiscountProcess = false;
            }
          } else {
            item.isReadyToDiscountProcess = true;
          }
          break;
        case OutInvoiceMovementTypeEnum.OUT_BATCH:
          if (item.batchId) {
            item.isReadyToDiscountProcess = true;
          } else {
            item.isReadyToDiscountProcess = false;
          }
          break;
        case OutInvoiceMovementTypeEnum.OUT_STOCK_BATCH:
          if (item.barcodeMandatory) {
            if (item.batchId && item.stockBarcodes.length === item.stockQty) {
              item.isReadyToDiscountProcess = true;
            } else {
              item.isReadyToDiscountProcess = false;
            }
          } else {
            item.isReadyToDiscountProcess = true;
          }
          break;
      }
    }
    if (outInvoice.items.every((item) => item.isReadyToDiscountProcess)) {
      outInvoice.isReadyToDiscountProcess = true;
    } else {
      outInvoice.isReadyToDiscountProcess = false;
    }
    outInvoice.isProcessStarted = true;
    return await outInvoice.save(session ? { session } : {});
  }

  async discountStockFromOutInvoice(
    invoiceId: Types.ObjectId,
    session?: ClientSession,
  ) {
    const invoice = await this.getOutInvoiceByArgs(
      {
        _id: invoiceId,
        isReadyToDiscountProcess: true,
      },
      session,
    );
    if (!invoice) return null;
    invoice.isStockDiscounted = true;
    invoice.stockDiscountedDate = new Date(Date.now());
    return await invoice.save(session ? { session } : {});
  }

  async addBarCodes(
    addBarcodesInput: AddBarcodesOutInvoiceDto,
    session?: ClientSession,
  ) {
    const outInvoice = await this.getOutInvoiceByArgs(
      {
        _id: addBarcodesInput.id,
        isStockDiscounted: false,
      },
      session,
    );
    if (!outInvoice) {
      return {
        status: StatusEnum.ERROR,
        message: 'documento de salida no encontrado',
        data: null,
      };
    }
    addBarcodesInput.items.forEach((item) => {
      for (const itemOutInvoice of outInvoice.items) {
        if (itemOutInvoice.id.toString() !== item.id.toString()) {
          continue;
        }
        if (!itemOutInvoice.barcodeMandatory) {
          continue;
        }
        if (
          itemOutInvoice.movementType === OutInvoiceMovementTypeEnum.OUT_STOCK
        ) {
          const repeatedBarCodes = item.barCodes.filter((barCode) =>
            itemOutInvoice.stockBarcodes.includes(barCode),
          );
          if (repeatedBarCodes.length > 0) {
            return {
              status: StatusEnum.ERROR,
              message: `los siguientes codigos de barra ya se encuentran en el documento de salida: ${repeatedBarCodes.join(
                ',',
              )}`,
              data: null,
            };
          }
          // check if the sum acomplish the qty
          if (
            item.barCodes.length + itemOutInvoice.stockBarcodes.length <=
            itemOutInvoice.stockQty
          ) {
            // push new items
            itemOutInvoice.stockBarcodes.push(...item.barCodes);
            // change status
            if (
              itemOutInvoice.stockBarcodes.length === itemOutInvoice.stockQty
            ) {
              itemOutInvoice.isReadyToDiscountProcess = true;
            }
          } else {
            return {
              status: StatusEnum.ERROR,
              message: `la cantidad de codigos de barra a agregar no puede ser mayor a la cantidad de productos en el documento de salida: ${item.barCodes.join(
                ',',
              )}`,
              data: null,
            };
          }
        } else if (
          itemOutInvoice.movementType ===
          OutInvoiceMovementTypeEnum.OUT_STOCK_BATCH
        ) {
          if (itemOutInvoice.batchId) {
            const repeatedBarCodes = item.barCodes.filter((barCode) =>
              itemOutInvoice.stockBarcodes.includes(barCode),
            );
            if (repeatedBarCodes.length > 0) {
              return {
                status: StatusEnum.ERROR,
                message: `los siguientes codigos de barra ya se encuentran en el documento de salida: ${repeatedBarCodes.join(
                  ',',
                )}`,
                data: null,
              };
            }
            // check if the sum acomplish the qty
            if (
              item.barCodes.length + itemOutInvoice.stockBarcodes.length <=
              itemOutInvoice.stockQty
            ) {
              // push new items
              itemOutInvoice.stockBarcodes.push(...item.barCodes);
              // change status
              if (
                itemOutInvoice.stockBarcodes.length === itemOutInvoice.stockQty
              ) {
                itemOutInvoice.isReadyToDiscountProcess = true;
              }
            } else {
              return {
                status: StatusEnum.ERROR,
                message: `la cantidad de codigos de barra a agregar no puede ser mayor a la cantidad de productos en el documento de salida: ${item.barCodes.join(
                  ',',
                )}`,
                data: null,
              };
            }
          }
        } else {
          return {
            status: StatusEnum.ERROR,
            message: `no se puede agregar codigos de barra a este documento de salida`,
            data: null,
          };
        }
      }
    });
    // save
    outInvoice.isProcessStarted = true;
    await outInvoice.save(session ? { session } : {});
    const updatedInvoiceProccess = await this.getOutInvoiceByArgs(
      {
        _id: addBarcodesInput.id,
      },
      session,
    );
    return {
      message: 'items aumentados',
      status: StatusEnum.OK,
      data: updatedInvoiceProccess,
    };
  }

  async removeBarcodes(
    removeBarcodesInput: RemoveBarcodesOutInvoiceDto,
    session?: ClientSession,
  ) {
    const outInvoice = await this.getOutInvoiceByArgs(
      {
        _id: removeBarcodesInput.id,
        isStockDiscounted: false,
      },
      session,
    );
    if (!outInvoice) {
      return {
        status: StatusEnum.ERROR,
        message: 'documento de salida no encontrado',
        data: null,
      };
    }
    removeBarcodesInput.items.forEach((item) => {
      const itemOutInvoiceIndex = outInvoice.items.findIndex(
        (itemOutInvoice) => itemOutInvoice.id.toString() === item.id.toString(),
      );
      if (itemOutInvoiceIndex !== -1) {
        // remove items
        outInvoice.items[itemOutInvoiceIndex].stockBarcodes = outInvoice.items[
          itemOutInvoiceIndex
        ].stockBarcodes.filter((barCode) => !item.barCodes.includes(barCode));
      }
    });
    // save
    outInvoice.isProcessStarted = true;
    await outInvoice.save(session ? { session } : {});
    const updatedInvoiceProccess = await this.getOutInvoiceByArgs(
      {
        _id: removeBarcodesInput.id,
      },
      session,
    );
    return {
      message: 'items removidos',
      status: StatusEnum.OK,
      data: updatedInvoiceProccess,
    };
  }

  async addBatchOriginToOutInvoice(
    input: AddBatchOriginToOutInvoiceInput,
    session?: ClientSession,
  ) {
    const outInvoice = await this.getOutInvoiceByArgs(
      {
        _id: input.id,
        isStockDiscounted: false,
      },
      session,
    );
    if (!outInvoice) {
      return {
        status: StatusEnum.ERROR,
        message: 'documento de salida no encontrado',
        data: null,
      };
    }

    for (const item of input.items) {
      const itemOutInvoiceIndex = outInvoice.items.findIndex(
        (itemOutInvoice) =>
          itemOutInvoice.id.toString() === item.itemId.toString(),
      );
      if (itemOutInvoiceIndex === -1) {
        return {
          status: StatusEnum.ERROR,
          message: 'item de documento de salida no encontrado',
          data: null,
        };
      }
      if (
        outInvoice.items[itemOutInvoiceIndex].productType !==
        ProductTypeEnum.BATCH
      ) {
        return {
          status: StatusEnum.ERROR,
          message:
            'no se puede agregar batch a un documento de salida de tipo unitario',
          data: null,
        };
      }

      outInvoice.items[itemOutInvoiceIndex].batchId = new Types.ObjectId(
        item.batchIdOrigin,
      );
      outInvoice.items[itemOutInvoiceIndex].stockQty = item.stockQty;
      outInvoice.items[itemOutInvoiceIndex].stockBarcodes = [];
      outInvoice.items[itemOutInvoiceIndex].width = item.width;
      outInvoice.items[itemOutInvoiceIndex].length = item.length;
      outInvoice.items[itemOutInvoiceIndex].height = item.height;
      outInvoice.items[itemOutInvoiceIndex].weight = item.weight;
    }

    const updatedOutInvoice = await outInvoice.save(session ? { session } : {});
    return {
      data: updatedOutInvoice,
      status: StatusEnum.OK,
      message: 'lote agregado al documento de salida',
    };
  }

  async removeBatchOriginFromOutInvoice(
    input: RemoveBatchOriginFromOutInvoiceInput,
    session?: ClientSession,
  ) {
    const outInvoice = await this.getOutInvoiceByArgs(
      {
        _id: input.id,
        isStockDiscounted: false,
      },
      session,
    );
    if (!outInvoice) {
      return {
        status: StatusEnum.ERROR,
        message: 'documento de salida no encontrado',
        data: null,
      };
    }

    for (const item of input.items) {
      const itemOutInvoiceIndex = outInvoice.items.findIndex(
        (itemOutInvoice) =>
          itemOutInvoice.id.toString() === item.itemId.toString(),
      );
      if (itemOutInvoiceIndex === -1) {
        return {
          status: StatusEnum.ERROR,
          message: 'item de documento de salida no encontrado',
          data: null,
        };
      }
      if (
        outInvoice.items[itemOutInvoiceIndex].productType !==
        ProductTypeEnum.BATCH
      ) {
        return {
          status: StatusEnum.ERROR,
          message:
            'no se puede eliminar lote de un documento de salida de tipo unitario',
          data: null,
        };
      }
      outInvoice.items[itemOutInvoiceIndex].batchId = null;
      outInvoice.items[itemOutInvoiceIndex].stockBarcodes = [];
      outInvoice.items[itemOutInvoiceIndex].width = null;
      outInvoice.items[itemOutInvoiceIndex].length = null;
      outInvoice.items[itemOutInvoiceIndex].height = null;
      outInvoice.items[itemOutInvoiceIndex].weight = null;
    }

    const updatedOutInvoice = await outInvoice.save(session ? { session } : {});
    return {
      data: updatedOutInvoice,
      status: StatusEnum.OK,
      message: 'lote eliminado del documento de salida',
    };
  }

  async removeBarcodesFromOutInvoices(
    barcodes: string[],
    excludeInvoices: Types.ObjectId[],
    session?: ClientSession,
  ) {
    const invoices = await this.outInvoiceModel.updateMany(
      {
        'items.stockBarcodes': { $in: barcodes },
        isStockDiscounted: false,
        _id: { $nin: excludeInvoices },
      },
      {
        $pull: {
          'items.$.stockBarcodes': { $in: barcodes },
          'items.$.isReadyToDiscountProcess': false,
          isReadyToDiscountProcess: false,
        },
      },
      {
        session,
      },
    );
    return invoices;
  }
  async removeBatchOriginFromOutInvoices(
    batchOriginIds: Types.ObjectId[],
    excludeOutInvoicesIds: Types.ObjectId[],
    session?: ClientSession,
  ) {
    const outInvoices = await this.outInvoiceModel.updateMany(
      {
        _id: { $nin: excludeOutInvoicesIds },
        isStockDiscounted: false,
        'items.batchId': { $in: batchOriginIds },
      },
      {
        $pull: {
          'items.$.batchId': { $in: batchOriginIds },
          'items.$.isReadyToDiscountProcess': false,
          isReadyToDiscountProcess: false,
        },
      },
      {
        session,
      },
    );
    return outInvoices;
  }
}
