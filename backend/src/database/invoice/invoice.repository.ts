import { Model } from 'mongoose';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { EntityRepository } from '../generic/base.generic';
import { CreateInvoiceInput } from './dtos/create-invoice.dto';
import { InvoiceDocument, Invoice } from './invoice.model';

@Injectable()
export class InvoiceRepository extends EntityRepository<InvoiceDocument> {
  constructor(
    @InjectModel(Invoice.name)
    private invoiceModel: Model<InvoiceDocument>,
  ) {
    super(invoiceModel);
  }
  async getInvoiceByArgs(args: object) {
    const invoice = await this.findOne({
      ...args,
      deleted: false,
    });
    return invoice || null;
  }
  async createInvoice(invoiceInput: CreateInvoiceInput) {
    const createdStock = new this.invoiceModel(invoiceInput);
    return await createdStock.save();
  }

  async getInvoices(dateInit: Date, dateFin: Date) {
    console.log(
      '🚀 ~ file: invoice.repository.ts:30 ~ InvoiceRepository ~ getInvoices ~ dateFin:',
      dateFin,
    );
    console.log(
      '🚀 ~ file: invoice.repository.ts:30 ~ InvoiceRepository ~ getInvoices ~ dateInit:',
      dateInit,
    );
    console.time('getInvoices');
    const invoices = await this.invoiceModel.aggregate([
      {
        $match: {
          invoiceDate: {
            $gte: new Date(dateInit),
            $lte: new Date(dateFin),
          },
        },
      },
      {
        $sort: {
          invoiceDate: -1,
        },
      },
      {
        $replaceRoot: {
          newRoot: '$originalData',
        },
      },
    ]);
    console.timeEnd('getInvoices');
    return invoices;
  }
}
