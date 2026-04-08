import { Injectable } from '@nestjs/common';
import { Types } from 'mongoose';
import { StatusEnum } from 'src/common/enums';
import { PaginationInterface } from 'src/database/generic/pagination-dto.generic';
import { AddBatchOriginToOutInvoiceInput } from './dto/add-batch-origin.input';
import { RemoveBatchOriginFromOutInvoiceInput } from './dto/remove-batch-origin.input';
import { OutInvoiceRepository } from 'src/database/outInvoice/outInvoice.repository';
import { StockRepository } from 'src/database/stock/stock.repository';
import { CreateOutInvoiceInput } from './dto/create-out-invoice.input';
import { WarehouseRepository } from 'src/database/warehouse/warehouse.repository';
import { RemoveBarcodesOutInvoiceDto } from 'src/database/outInvoice/dtos/remove-bar-codes.dto';
import { AddBarcodesOutInvoiceDto } from 'src/database/outInvoice/dtos/add-bar-codes.dto';

@Injectable()
export class OutInvoicesService {
  constructor(
    private readonly outInvoiceRepository: OutInvoiceRepository,
    private readonly stockRepository: StockRepository,
    private readonly warehouseRepository: WarehouseRepository,
  ) {}

  async getOutInvoices(inputPagination: PaginationInterface) {
    try {
      const invoices =
        await this.outInvoiceRepository.getOutInvoices(inputPagination);
      return {
        ...invoices,
        status: StatusEnum.OK,
        message: 'facturas de salida encontradas',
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

  async addCodeBarToOutInvoice(input: AddBarcodesOutInvoiceDto) {
    try {
      // validate barcodes from stock
      for (const item of input.items) {
        const stock = await this.stockRepository.getStockByArgs({
          _id: new Types.ObjectId(item.stockId),
        });
        if (!stock) throw new Error('stock no encontrado');
      }
      const outInvoice = await this.outInvoiceRepository.addBarCodes(input);
      await this.outInvoiceRepository.tryToChangeProcessOutInvoiceReady(
        outInvoice.data.id,
        input.items.map((item) => ({
          stockId: new Types.ObjectId(item.stockId),
        })),
      );
      return outInvoice;
    } catch (error) {
      console.log(
        '🚀 ~ file: outInvoices.service.ts:57 ~ OutInvoicesService ~ addCodeBarToOutInvoice ~ error:',
        error,
      );
      return {
        status: StatusEnum.ERROR,
        message: error.message,
        data: null,
      };
    }
  }

  async removeCodeBarToOutInvoice(input: RemoveBarcodesOutInvoiceDto) {
    try {
      const outInvoice = await this.outInvoiceRepository.removeBarcodes(input);
      await this.outInvoiceRepository.tryToChangeProcessOutInvoiceReady(
        outInvoice.data.id,
        input.items.map((item) => ({
          stockId: new Types.ObjectId(item.stockId),
        })),
      );
      return outInvoice;
    } catch (error) {
      return {
        status: StatusEnum.ERROR,
        message: error.message,
        data: null,
      };
    }
  }

  async addBatchOriginToOutInvoice(input: AddBatchOriginToOutInvoiceInput) {
    try {
      const outInvoice =
        await this.outInvoiceRepository.addBatchOriginToOutInvoice(input);
      await this.outInvoiceRepository.tryToChangeProcessOutInvoiceReady(
        outInvoice.data.id,
        input.items.map((item) => ({
          stockId: new Types.ObjectId(item.stockId),
        })),
      );
      return outInvoice;
    } catch (error) {
      return {
        status: StatusEnum.ERROR,
        message: error.message,
        data: null,
      };
    }
  }

  async removeBatchOriginFromOutInvoice(
    input: RemoveBatchOriginFromOutInvoiceInput,
  ) {
    try {
      const outInvoice =
        await this.outInvoiceRepository.removeBatchOriginFromOutInvoice(input);
      await this.outInvoiceRepository.tryToChangeProcessOutInvoiceReady(
        outInvoice.data.id,
        input.items.map((item) => ({
          stockId: new Types.ObjectId(item.stockId),
        })),
      );
      return outInvoice;
    } catch (error) {
      return {
        status: StatusEnum.ERROR,
        message: error.message,
        data: null,
      };
    }
  }

  async getOutInvoiceById(id: Types.ObjectId) {
    try {
      const invoice = await this.outInvoiceRepository.getOutInvoiceByArgs({
        _id: new Types.ObjectId(id),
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

  async createOutInvoice(createOutInvoiceInput: CreateOutInvoiceInput) {
    try {
      const invoice = await this.outInvoiceRepository.createInvoice({
        ...createOutInvoiceInput,
        originalData: '' as any,
        isReadyToDiscountProcess: false,
        items: createOutInvoiceInput.items.map((item) => ({
          ...item,
          isReadyToDiscountProcess: false,
          id: new Types.ObjectId(),
        })),
        warehouseId: new Types.ObjectId(createOutInvoiceInput.warehouseId),
      });
      await this.outInvoiceRepository.tryToChangeProcessOutInvoiceReady(
        invoice.id,
        createOutInvoiceInput.items.map((item) => ({
          stockId: new Types.ObjectId(item.stockId),
        })),
      );
      return {
        data: invoice,
        status: StatusEnum.OK,
        message: 'documento de salida creado',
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
