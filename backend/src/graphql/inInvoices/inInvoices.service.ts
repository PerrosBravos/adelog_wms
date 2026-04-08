import { Injectable } from '@nestjs/common';
import { Types } from 'mongoose';
import { StatusEnum } from 'src/common/enums';
import { PaginationInterface } from 'src/database/generic/pagination-dto.generic';
import { InInvoiceRepository } from 'src/database/inInvoice/inInvoice.repository';
import { StockRepository } from 'src/database/stock/stock.repository';
import { CreateInInvoiceInput } from './dto/create-in-invoice.input';
import { v4 } from 'uuid';
@Injectable()
export class InInvoicesService {
  constructor(
    private readonly inInvoiceRepository: InInvoiceRepository,
    private readonly stockRepository: StockRepository,
  ) {}

  async getInInvoices(inputPagination: PaginationInterface) {
    try {
      const invoices =
        await this.inInvoiceRepository.getInInvoices(inputPagination);
      return {
        ...invoices,
        status: StatusEnum.OK,
        message: 'facturas de entrada encontradas',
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
  // async addCodeBarToInInvoice(input: AddBarcodesDto) {
  //   try {
  //     // validate barcodes from stock
  //     for (const item of input.items) {
  //       const stock = await this.stockRepository.getStockByArgs({
  //         _id: item.stockId,
  //       });
  //       if (!stock) throw new Error('stock no encontrado');
  //     }
  //     const invoice = await this.inInvoiceRepository.addBarCodes(input);
  //     return invoice;
  //   } catch (error) {
  //     return {
  //       status: StatusEnum.ERROR,
  //       message: error.message,
  //       data: null,
  //     };
  //   }
  // }
  //async removeCodeBarToInInvoice(input: RemoveBarcodesDto) {
  //  try {
  //    const invoice = await this.inInvoiceRepository.removeBarcodes(input);
  //    return invoice;
  //  } catch (error) {
  //    return {
  //      status: StatusEnum.ERROR,
  //      message: error.message,
  //      data: null,
  //    };
  //  }
  //}
  async getInInvoiceById(id: Types.ObjectId) {
    try {
      const invoice = await this.inInvoiceRepository.getInvoiceByArgs({
        _id: id,
      });
      if (!invoice) throw new Error('factura no encontrada');
      return {
        data: invoice,
        status: StatusEnum.OK,
        message: 'factura encontrado',
      };
    } catch (error) {
      return {
        status: StatusEnum.ERROR,
        message: error.message,
        data: null,
      };
    }
  }
  async createInInvoice(createInInvoiceInput: CreateInInvoiceInput) {
    try {
      const invoice = await this.inInvoiceRepository.createInvoice({
        ...createInInvoiceInput,
        idBsale: v4(),
        originalData: '' as any,
        isReadyToAddToStockProcess: false,
        status: true,
        invoiceDocumentType: 'INVOICE',
        invoiceNumber: v4(),
        urlPublicView: '',
      });
      return {
        data: invoice,
        status: StatusEnum.OK,
        message: 'factura de entrada creada',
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
