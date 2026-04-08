import { Inject, Injectable } from '@nestjs/common';
import { WarehouseRepository } from '../warehouse/warehouse.repository';
import { VariantRepository } from '../variant/variant.repository';
import { StockRepository } from '../stock/stock.repository';
import { StockReceptionRepository } from '../stockReception/stockReception.repository';
import { OutInvoiceRepository } from '../outInvoice/outInvoice.repository';
import { StockHistoryRepository } from '../stockHistory/stock-history.repository';
import { InvoiceRepository } from '../invoice/invoice.repository';
import { InInvoiceRepository } from '../inInvoice/inInvoice.repository';
import { v4 } from 'uuid';
import { CreateStockInput } from '../stock/dtos/create-stock.dto';
import { Connection, Types } from 'mongoose';
import { InjectConnection } from '@nestjs/mongoose';
import { StockMovementRepository } from '../stockMovement/stockMovement.repository';
import { ERP_SERVICE } from 'src/common/constants';
import { ErpService } from 'src/services/erp.service';

const generateRandomBarcode = () => {
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let barcode = '';
  for (let i = 0; i < 12; i++) {
    barcode += characters.charAt(Math.floor(Math.random() * characters.length));
  }
  return barcode;
};
@Injectable()
export class SeedRepository {
  constructor(
    private readonly warehouseRepository: WarehouseRepository,
    private readonly variantRepository: VariantRepository,
    private readonly stockRepository: StockRepository,
    private readonly stockReceptionRepository: StockReceptionRepository,
    private readonly outInvoiceRepository: OutInvoiceRepository,
    private readonly stockHistoryRepository: StockHistoryRepository,
    private readonly invoiceRepository: InvoiceRepository,
    private readonly inInvoiceRepository: InInvoiceRepository,
    private readonly stockMovementRepository: StockMovementRepository,
    @Inject(ERP_SERVICE) private readonly kameService: ErpService,
    @InjectConnection() private readonly connection: Connection,
  ) {}

  async deleteAll() {
    await this.variantRepository.deleteAllDocuments();
    await this.stockRepository.deleteAllDocuments();
    await this.stockReceptionRepository.deleteAllDocuments();
    await this.outInvoiceRepository.deleteAllDocuments();
    await this.stockHistoryRepository.deleteAllDocuments();
    await this.invoiceRepository.deleteAllDocuments();
    await this.inInvoiceRepository.deleteAllDocuments();
    await this.stockMovementRepository.deleteAllDocuments();
  }
  async seedAll() {
    const warehouses = [
      {
        name: 'Ventas1',
        code: 'ventas1',
        officeId: '1',
        status: true,
        updatedAt: new Date(),
      },
      {
        name: 'Ventas2',
        code: 'ventas2',
        officeId: '2',
        status: true,
        updatedAt: new Date(),
      },
      {
        name: 'Mantenimiento',
        code: 'mantenimiento',
        officeId: '3',
        status: true,
        updatedAt: new Date(),
      },
      {
        name: 'Usando',
        code: 'usando',
        officeId: '4',
        status: true,
        updatedAt: new Date(),
      },
    ];
    // const variants: UpsertVariantInput[] = [
    //   {
    //     externalVariantId: '1',
    //     productTitle: 'TRANSPALETA MANUAL ANGOSTA 2000KG',
    //     externalProductId: v4(),
    //     description: 'Horquilla 550x1150mm, Capacidad 2000Kg.',
    //     code: 'TMN20-A',
    //     barcode: generateRandomBarcode(),
    //     originalData: '' as any,
    //     status: true,
    //     updatedAt: new Date(),
    //   },
    //   {
    //     externalVariantId: '2',
    //     productTitle: 'TRANSPALETA MANUAL DELGADA 2000KG',
    //     externalProductId: v4(),
    //     description: 'Horquilla 685x1150mm, Capacidad 2000Kg.',
    //     code: 'TMN20-B',
    //     barcode: generateRandomBarcode(),
    //     originalData: '' as any,
    //     status: true,
    //     updatedAt: new Date(),
    //   },
    //   {
    //     externalVariantId: '3',
    //     productTitle: 'TRANSPALETA MANUAL ANCHA 2500KG',
    //     externalProductId: v4(),
    //     description: 'Horquilla 685x1150mm, Capacidad 2500Kg.',
    //     code: 'TMN25-A',
    //     barcode: generateRandomBarcode(),
    //     originalData: '' as any,
    //     status: true,
    //     updatedAt: new Date(),
    //   },
    //   {
    //     externalVariantId: '4',
    //     productTitle: 'TRANSPALETA MANUAL ANCHA 3000KG',
    //     externalProductId: v4(),
    //     description: 'Horquilla 685x1150mm, Capacidad 3000Kg.',
    //     code: 'TMN30-A',
    //     barcode: generateRandomBarcode(),
    //     originalData: '' as any,
    //     status: true,
    //     updatedAt: new Date(),
    //   },
    //   {
    //     externalVariantId: '5',
    //     productTitle: 'TRANSPALETA MANUAL ANCHA 3500KG',
    //     externalProductId: v4(),
    //     description: 'Horquilla 685x1150mm, Capacidad 3500Kg.',
    //     code: 'TMN35-A',
    //     barcode: generateRandomBarcode(),
    //     originalData: '' as any,
    //     status: true,
    //     updatedAt: new Date(),
    //   },
    // ];
    await Promise.all(
      warehouses.map(async (warehouse) =>
        this.warehouseRepository.upsertWarehouse(warehouse),
      ),
    );
    const createdWarehouses = await this.warehouseRepository.getWarehouses({
      page: 1,
      rows: 100,
    });
    // await Promise.all(
    //   variants.map(async (variant) =>
    //     this.variantRepository.upsertVariantBySku(variant),
    //   ),
    // );
    // const createdVariants = await this.variantRepository.getVariants({
    //   page: 1,
    //   rows: 100,
    // });
    // craate stocks in each warehouse
    // for (const warehouse of createdWarehouses.data) {
    //   for (const variant of createdVariants.data) {
    //     const stock: CreateStockInput = {
    //       code: v4(),
    //       sku: variant.code,
    //       warehouseId: warehouse.id,
    //       variantId: variant.id,
    //       alertStock: 10,
    //       externalQuantity: 10,
    //       externalQuantityAvailable: 10,
    //       externalQuantityReserved: 0,
    //       externalQuantityLastUpdated: new Date(),
    //       qty: 10,
    //       status: true,
    //     };
    //     const createdStock = await this.stockRepository.createStock(stock);
    //     await this.stockRepository.updateStock({
    //       id: createdStock.id,
    //       stockBarCodes: Array.from({ length: 10 }, () =>
    //         generateRandomBarcode(),
    //       ),
    //     });
    //   }
    // }
  }
  async mapWarehouses(
    input: {
      sku: string;
      almacen: string;
      qty: number;
    }[],
  ) {
    const res: { sku: string; warehouseId: Types.ObjectId; qty: number }[] = [];
    for (const item of input) {
      // get warehouse by code
      const warehouse = await this.warehouseRepository.getWarehouseByArgs({
        code: { $regex: new RegExp(`^${item.almacen.trim()}$`, 'i') },
      });
      if (!warehouse) {
        throw new Error(
          `El almacén ${item.almacen} no existe en la base de datos`,
        );
      }
      // get variant by sku
      const variant = await this.variantRepository.getVariantByArgs({
        code: item.sku,
      });
      if (!variant) {
        throw new Error(`El SKU ${item.sku} no existe en la base de datos`);
      }
      // push to res
      res.push({
        sku: item.sku,
        warehouseId: new Types.ObjectId(warehouse.id),
        qty: item.qty,
      });
    }
    return res;
  }
  async seedForIngestStock(
    input: { sku: string; warehouseId: Types.ObjectId | string; qty: number }[],
  ) {
    const session = await this.connection.startSession();
    session.startTransaction();
    try {
      await this.stockReceptionRepository.deleteAllDocuments(session);
      await this.outInvoiceRepository.deleteAllDocuments(session);
      await this.stockHistoryRepository.deleteAllDocuments(session);
      await this.invoiceRepository.deleteAllDocuments(session);
      await this.inInvoiceRepository.deleteAllDocuments(session);
      await this.stockRepository.deleteAllDocuments(session);
      // get all skus
      const skus = input.map((item) => item.sku);
      // remove duplicates
      const uniqueSkus = Array.from(new Set(skus));
      // check if all skus exist in the database
      const existingVariants = await this.variantRepository.getVariantsByArgs({
        code: { $in: uniqueSkus },
        deleted: false,
      });
      // check if all skus exist in the database
      if (existingVariants.length !== uniqueSkus.length) {
        // throw error of not found skus
        const notFoundSkus = uniqueSkus.filter(
          (sku) => !existingVariants.some((variant) => variant.code === sku),
        );
        throw new Error(
          `Los siguientes SKUs no existen en la base de datos: ${notFoundSkus.join(', ')}`,
        );
      }
      // create stock of each sku in all warehouses
      const warehouses = await this.warehouseRepository.getAllWarehouses();
      if (warehouses.length === 0) {
        throw new Error('No existen almacenes en la base de datos');
      }
      // create stock
      for await (const warehouse of warehouses) {
        for (const item of existingVariants) {
          const stock: CreateStockInput = {
            code: v4(),
            sku: item.code,
            warehouseId: new Types.ObjectId(warehouse.id),
            variantId: new Types.ObjectId(item.id),
            alertStock: 0,
            externalQuantity: 0,
            externalQuantityAvailable: 0,
            externalQuantityReserved: 0,
            externalQuantityLastUpdated: new Date(),
            qty: 0,
            status: true,
            productType: item.productType,
            barcodeMandatory: item.barcodeMandatory,
          };
          await this.stockRepository.createStock(stock, session);
        }
      }
      // update qty of each stock
      for await (const item of input) {
        const stock = await this.stockRepository.getStockByArgs(
          {
            sku: item.sku,
            warehouseId: item.warehouseId,
          },
          session,
        );
        if (!stock) {
          continue; // Skip if stock not found
        }
        await this.stockRepository.updateStock(
          {
            id: stock.id,
            qty: item.qty,
            externalQuantity: item.qty,
            externalQuantityAvailable: item.qty,
            externalQuantityReserved: 0,
            externalQuantityLastUpdated: new Date(),
            stockBarCodes: Array.from({ length: item.qty }, () =>
              this.generateRandomBarcode(item.sku),
            ),
          },
          session,
        );
      }
      await session.commitTransaction();
      session.endSession();
    } catch (error) {
      console.log(
        '🚀 ~ seed.service.ts:282 ~ SeedRepository ~ seedForIngestStock ~ error:',
        error,
      );
      await session.abortTransaction();
      session.endSession();
    }
  }
  private generateRandomBarcode(sku: string): string {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    // remove spaces and special characters from sku
    sku = sku.replace(/[^A-Z0-9]/gi, '').toUpperCase();
    let barcode = sku.length > 6 ? sku.slice(0, 6) : sku;
    while (barcode.length < 12) {
      barcode += characters.charAt(
        Math.floor(Math.random() * characters.length),
      );
    }
    return barcode.slice(0, 12); // Ensure the barcode is exactly 12 characters long
  }
  async getSales() {
    const sales = await this.kameService.getSales(new Date('2025-04-01'), new Date('2025-04-31'));
    console.log("🚀 ~ seed.service.ts:327 ~ SeedRepository ~ getSales ~ sales:", sales);
    return sales;
  }
}
