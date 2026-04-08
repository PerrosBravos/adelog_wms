import { ClientSession, Model, Types } from 'mongoose';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { EntityRepository } from '../generic/base.generic';
import { PaginationInterface } from '../generic/pagination-dto.generic';
import { CreateInInvoiceInput } from './dtos/create-in-invoice.dto';
import { InInvoiceDocument, InInvoice } from './inInvoice.model';
import { UpdateInInvoiceInput } from './dtos/update-in-invoice.dto';
import { AddBarcodesDto } from './dtos/add-bar-codes.dto';
import { RemoveBarcodesDto } from './dtos/remove-bar-codes.dto';
import { StatusEnum } from 'src/common/enums';
@Injectable()
export class InInvoiceRepository extends EntityRepository<InInvoiceDocument> {
  constructor(
    @InjectModel(InInvoice.name)
    private inInvoiceModel: Model<InInvoiceDocument>,
  ) {
    super(inInvoiceModel);
  }
  async getInvoiceByArgs(args: object) {
    const invoice = await this.findOne({
      ...args,
      deleted: false,
    });
    return invoice || null;
  }
  async createInvoice(invoiceInput: CreateInInvoiceInput) {
    const createdStock = new this.inInvoiceModel(invoiceInput);
    return await createdStock.save();
  }
  async updateInvoice(invoiceInput: UpdateInInvoiceInput) {
    return this.inInvoiceModel.updateOne(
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
  }
  async getInInvoices(inputPagination: PaginationInterface) {
    const invoices = await this.getAllPaginated(inputPagination);
    return invoices;
  }
  async tryToChangeProcessInvoiceReady(invoiceId: Types.ObjectId) {
    const invoice = await this.getInvoiceByArgs({
      _id: invoiceId,
      isStockAdded: false,
    });
    if (!invoice) return null;
    if (
      invoice.items.filter((item) => item.qty === item.barCodes.length)
        .length === invoice.items.length
    ) {
      invoice.isReadyToAddToStockProcess = true;
      invoice.items = invoice.items.map((item) => {
        // check if the sum acomplish the qty
        if (item.barCodes.length === item.qty) {
          // change status
          item.isReadyToAddedProcess = true;
          return item;
        } else {
          item.isReadyToAddedProcess = false;
          return item;
        }
      });
      return await invoice.save();
    }
    invoice.items = invoice.items.map((item) => {
      // check if the sum acomplish the qty
      if (item.barCodes.length === item.qty) {
        // change status
        item.isReadyToAddedProcess = true;
        return item;
      } else {
        item.isReadyToAddedProcess = false;
        return item;
      }
    });
    invoice.isReadyToAddToStockProcess = false;
    await invoice.save();
    return null;
  }
  async addInvoiceStocksToStock(
    invoiceId: Types.ObjectId,
    session?: ClientSession,
  ) {
    const invoice = await this.getInvoiceByArgs({
      _id: invoiceId,
      isReadyToAddToStockProcess: true,
    });
    if (!invoice) return null;
    invoice.isStockAdded = true;
    invoice.stockAddedDate = new Date();
    return await invoice.save(session ? { session } : {});
  }
  async addBarCodes(addBarcodesInput: AddBarcodesDto) {
    const invoice = await this.getInvoiceByArgs({
      _id: addBarcodesInput.id,
      isStockAdded: false,
    });
    if (!invoice) {
      return {
        status: StatusEnum.ERROR,
        message: 'factura no encontrada',
        data: null,
      };
    }
    addBarcodesInput.items.forEach((item) => {
      // find item on db
      const index = invoice.items.findIndex(
        (itemDb) => itemDb.stockId.toString() === item.stockId.toString(),
      );
      if (index !== -1) {
        // check repeated items
        const repeatedItems = item.barCodes.filter((barCode) =>
          invoice.items[index].barCodes.includes(barCode),
        );
        if (repeatedItems.length > 0) {
          throw new Error(
            `los siguientes codigos de barra ya se encuentran en la factura: ${repeatedItems.join(
              ',',
            )}`,
          );
        }
        // check if the sum acomplish the qty
        if (
          item.barCodes.length + invoice.items[index].barCodes.length <=
          invoice.items[index].qty
        ) {
          // push new items
          invoice.items[index].barCodes.push(...item.barCodes);
          // change status
          if (
            invoice.items[index].barCodes.length === invoice.items[index].qty
          ) {
            invoice.items[index].isReadyToAddedProcess = true;
          }
        } else {
          throw new Error(
            `la cantidad de codigos de barra a agregar no puede ser mayor a la cantidad de productos en la factura: ${item.barCodes.join(
              ',',
            )}`,
          );
        }
      }
    });
    // save
    invoice.isProcessStarted = true;
    await invoice.save();
    await this.tryToChangeProcessInvoiceReady(invoice.id);
    const updatedInvoiceProccess = await this.getInvoiceByArgs({
      _id: addBarcodesInput.id,
    });
    return {
      message: 'items aumentados',
      status: StatusEnum.OK,
      data: updatedInvoiceProccess,
    };
  }
  async removeBarcodes(removeBarcodesInput: RemoveBarcodesDto) {
    let invoice = await this.getInvoiceByArgs({
      _id: removeBarcodesInput.id,
      isStockAdded: false,
    });
    if (!invoice) {
      return {
        status: StatusEnum.ERROR,
        message: 'factura no encontrada',
        data: null,
      };
    }
    removeBarcodesInput.items.forEach((item) => {
      // find item on db
      const index = invoice.items.findIndex(
        (itemDb) => itemDb.stockId.toString() === item.stockId.toString(),
      );
      if (index !== -1) {
        // remove items
        invoice.items[index].barCodes = invoice.items[index].barCodes.filter(
          (barCode) => !item.barCodes.includes(barCode),
        );
      }
    });
    // save
    if (
      invoice.items.filter((item) => item.barCodes.length === 0).length ===
      invoice.items.length
    ) {
      console.log('PROCCESS STARTED FALSE');
      invoice.isProcessStarted = false;
    }
    console.log('BEFORE SAVE');
    invoice = await invoice.save();
    console.log(
      '🚀 ~ file: outInvoice.repository.ts:198 ~ InInvoiceRepository ~ removeBarcodes ~ invoice:',
      invoice.id,
    );
    await this.tryToChangeProcessInvoiceReady(invoice.id);
    const updatedInvoiceProccess = await this.getInvoiceByArgs({
      _id: invoice.id,
    });
    return {
      message: 'items removidos',
      status: StatusEnum.OK,
      data: updatedInvoiceProccess,
    };
  }
  async removeBarcodesFromInInvoices(
    barcodes: string[],
    session?: ClientSession,
  ) {
    const invoices = await this.inInvoiceModel.updateMany(
      {
        'items.barCodes': { $in: barcodes },
        isStockAdded: false,
      },
      {
        $pull: {
          'items.$.barCodes': { $in: barcodes },
        },
      },
      {
        session,
      },
    );
    return invoices;
  }
}
