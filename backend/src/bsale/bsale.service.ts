import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import {
  OutInvoiceMovementTypeEnum,
  ProductTypeEnum,
  StatusEnum,
  StockActionEnum,
} from 'src/common/enums';

import { BsaleConfigRepository } from 'src/database/bsale-config/bsale-config.repository';
import { WebhookDto } from './dtos/webhook.dto';
// import { AxiosResponse } from 'axios';
import { VariantRepository } from 'src/database/variant/variant.repository';
import { WarehouseRepository } from 'src/database/warehouse/warehouse.repository';
import { StockRepository } from 'src/database/stock/stock.repository';
import { OutInvoiceRepository } from 'src/database/outInvoice/outInvoice.repository';
import { Items } from 'src/database/outInvoice/outInvoice.model';
import { ItemInInvoice as ItemsInInvoice } from 'src/database/inInvoice/inInvoice.model';
import { Connection, Types } from 'mongoose';
import { InvoiceRepository } from 'src/database/invoice/invoice.repository';
import { InInvoiceRepository } from 'src/database/inInvoice/inInvoice.repository';
import { StockReceptionRepository } from 'src/database/stockReception/stockReception.repository';
import { InjectConnection } from '@nestjs/mongoose';
import { StockHistoryRepository } from 'src/database/stockHistory/stock-history.repository';

@Injectable()
export class BsaleService {
  constructor(
    private readonly httpService: HttpService,
    private readonly bsaleConfigRepository: BsaleConfigRepository,
    private readonly variantRepository: VariantRepository,
    private readonly warehouseRepository: WarehouseRepository,
    private readonly stockRepository: StockRepository,
    private readonly outInvoiceRepository: OutInvoiceRepository,
    private readonly invoiceRepository: InvoiceRepository,
    private readonly inInvoiceRepository: InInvoiceRepository,
    private readonly stockReceptionRepository: StockReceptionRepository,
    private readonly stockHistoryRepository: StockHistoryRepository,
    @InjectConnection() private readonly connection: Connection,
  ) {}
  private async getAuthHeaders() {
    const bsaleConfig = await this.bsaleConfigRepository.getBsaleConfig();
    if (!bsaleConfig) throw new Error('No existe configuracion de bsale');
    const headers = {
      'Content-Type': 'application/json',
      'access-token': bsaleConfig.accessToken,
    };
    return {
      headers,
      baseUrl: bsaleConfig.url,
    };
  }
  private async getResourceFromBsale(resource: string): Promise<any> {
    const { headers, baseUrl } = await this.getAuthHeaders();
    const response = await this.httpService.axiosRef.get<any>(
      `${baseUrl}/${resource}`,
      {
        headers,
      },
    );
    return response.data;
  }
  private async getUrlFromBsale(url: string): Promise<any> {
    const { headers } = await this.getAuthHeaders();
    const response = await this.httpService.axiosRef.get<any>(url, {
      headers,
    });
    return response.data;
  }
  private async getVariantsBsale() {
    try {
      const data = await this.getResourceFromBsale(
        'v1/variants.json?limit=50&expand=[product]',
      );
      if (data.count <= 50) {
        return data.items;
      }
      let offset = 0;
      const totalItems = data.count;
      const totalPages = Math.ceil(totalItems / 50);
      const paginationIterator: number[] = [];
      for (let currentPage = 1; currentPage <= totalPages; currentPage++) {
        paginationIterator.push(offset);
        offset += 50;
      }
      let variantAccumlator = [];
      await Promise.all(
        paginationIterator.map(async (offsetItem) => {
          const dataBsale = await this.getResourceFromBsale(
            `v1/variants.json?limit=50&offset=${offsetItem}&expand=[product]`,
          );
          variantAccumlator = [...variantAccumlator, ...dataBsale.items];
        }),
      );
      return variantAccumlator;
    } catch (error) {
      console.log(
        '🚀 ~ file: bsale.service.ts:74 ~ BsaleService ~ getVariants ~ error:',
        error,
      );
      return [];
    }
  }
  private async getStocksBsale() {
    try {
      const data = await this.getResourceFromBsale('v1/stocks.json?limit=50');
      if (data.count <= 50) {
        return data.items;
      }
      let offset = 0;
      const totalItems = data.count;
      const totalPages = Math.ceil(totalItems / 50);
      const paginationIterator: number[] = [];
      for (let currentPage = 1; currentPage <= totalPages; currentPage++) {
        paginationIterator.push(offset);
        offset += 50;
      }
      let stockAccumlator = [];
      await Promise.all(
        paginationIterator.map(async (offsetItem) => {
          const dataBsale = await this.getResourceFromBsale(
            `v1/stocks.json?limit=50&offset=${offsetItem}`,
          );
          stockAccumlator = [...stockAccumlator, ...dataBsale.items];
        }),
      );
      return stockAccumlator;
    } catch (error) {
      console.log(
        '🚀 ~ file: bsale.service.ts:106 ~ BsaleService ~ getStocks ~ error:',
        error,
      );
      return [];
    }
  }
  private async getStockReceptionsBsale(dateInit: Date, dateFinish: Date) {
    try {
      if (dateInit.getTime() > dateFinish.getTime())
        throw new Error('Fecha de inicio es mayor a fecha de termino');
      // get dates between day by day
      const dateArray = [];
      const currentDate = dateInit;
      while (currentDate <= dateFinish) {
        dateArray.push(new Date(currentDate));
        currentDate.setDate(currentDate.getDate() + 1);
        console.log(
          '🚀 ~ file: bsale.service.ts:135 ~ BsaleService ~ getStockReceptionsBsale ~ currentDate:',
          currentDate,
        );
      }
      const datesTransformed = dateArray.map((dateAux) =>
        Math.floor(dateAux.getTime() / 1000),
      );
      const finalStockReceptionAccumlator = [];
      console.log(
        '🚀 ~ file: bsale.service.ts:143 ~ BsaleService ~ getStockReceptionsBsale ~ datesTransformed:',
        datesTransformed,
      );
      for (const dateTransformed of datesTransformed) {
        const data = await this.getResourceFromBsale(
          `v1/stocks/receptions.json?limit=50&expand=[details]&admissiondate=${dateTransformed}`,
        );
        let offset = 0;
        const totalItems = data.count;
        const totalPages = Math.ceil(totalItems / 50);
        const paginationIterator: number[] = [];
        for (let currentPage = 1; currentPage <= totalPages; currentPage++) {
          paginationIterator.push(offset);
          offset += 50;
        }
        console.log(
          '🚀 ~ file: bsale.service.ts:151 ~ BsaleService ~ getStockReceptionsBsale ~ paginationIterator:',
          paginationIterator,
        );
        let stockReceptionAccumlator = [];
        for (const offsetItem of paginationIterator) {
          const dataBsale = await this.getResourceFromBsale(
            `v1/stocks/receptions.json?limit=50&offset=${offsetItem}&expand=[details]&admissiondate=${dateTransformed}`,
          );
          for (const item of dataBsale.items) {
            if (item.details.count > 25) {
              const dataBsaleItemDetails = await this.getUrlFromBsale(
                `${item.details.href}?limit=50`,
              );
              if (dataBsaleItemDetails.count > 50) {
                let offset = 0;
                const totalItems = dataBsaleItemDetails.count;
                const totalPages = Math.ceil(totalItems / 50);
                const paginationIterator: number[] = [];
                for (
                  let currentPage = 1;
                  currentPage <= totalPages;
                  currentPage++
                ) {
                  paginationIterator.push(offset);
                  offset += 50;
                }
                let stockReceptionAuxAccumlator = [];
                for (const offsetItem of paginationIterator) {
                  const dataBsale = await this.getUrlFromBsale(
                    `${item.details.href}?limit=50&offset=${offsetItem}`,
                  );
                  stockReceptionAuxAccumlator = [
                    ...stockReceptionAuxAccumlator,
                    ...dataBsale.items,
                  ];
                }
                item.details.items = stockReceptionAuxAccumlator;
              } else {
                item.details = dataBsaleItemDetails;
              }
            }
          }
          stockReceptionAccumlator = [
            ...stockReceptionAccumlator,
            ...dataBsale.items,
          ];
        }
        finalStockReceptionAccumlator.push(...stockReceptionAccumlator);
      }
      return finalStockReceptionAccumlator;
    } catch (error) {
      console.log(
        '🚀 ~ file: bsale.service.ts:74 ~ BsaleService ~ getVariants ~ error:',
        error,
      );
      return [];
    }
  }
  async syncStockBsale(stockId: Types.ObjectId) {
    try {
      const stockInstance = await this.stockRepository.getStockByArgs({
        _id: stockId,
      });
      if (!stockInstance) throw new Error('No existe stock');
      const stock = await this.getResourceFromBsale(
        `v1/stocks/${stockInstance.code}.json`,
      );
      console.log(
        '🚀 ~ file: bsale.service.ts:134 ~ BsaleService ~ syncStockBsale ~ stock:',
        stock,
      );
      const updatedStock = await this.stockRepository.updateStock({
        id: stockInstance.id,
        externalQuantity: stock.quantity,
        externalQuantityAvailable: stock.quantityAvailable,
        externalQuantityLastUpdated: new Date(),
        externalQuantityReserved: stock.quantityReserved,
        status: true,
      });
      return {
        status: StatusEnum.OK,
        message: 'Stock actualizado',
        data: updatedStock,
      };
    } catch (error) {
      console.log(
        '🚀 ~ file: bsale.service.ts:138 ~ BsaleService ~ syncStockBsale ~ error:',
        error,
      );
      return {
        status: StatusEnum.ERROR,
        message: error.message,
        data: null,
      };
    }
  }
  // async syncBsale() {
  //   try {
  //     // get variants and stocks from bsale
  //     const [variants, stocks] = await Promise.all([
  //       this.getVariantsBsale(),
  //       this.getStocksBsale(),
  //     ]);
  //     console.log('FINISH GET VARIANTS AND STOCK FROM BSALE');
  //     // upsert variants
  //     await Promise.all(
  //       variants.map((variant) =>
  //         this.variantRepository.upsertVariant({
  //           externalVariantId: variant.id,
  //           externalProductId: variant.product.id,
  //           description: variant.description,
  //           code: variant.code,
  //           barcode: variant.barCode || null,
  //           originalData: variant,
  //           status: true,
  //           updatedAt: new Date(),
  //           productTitle: variant.product.name,
  //         }),
  //       ),
  //     );
  //     console.log('FINISH UPSERT VARIANTS');
  //     // get all variants from db
  //     const variantsDb = await this.variantRepository.getAllVariants();
  //     // console.log("🚀 ~ file: bsale.service.ts:141 ~ BsaleService ~ syncBsale ~ variantsUpdated:", variantsUpdated)
  //     // upsert stocks and warehouses
  //     // get unique warehouses (office.id)
  //     console.log('stick qty', stocks.length);
  //     const warehouses = stocks.reduce((acc, stock) => {
  //       if (!acc.includes(stock.office.id)) {
  //         acc.push(stock.office.id);
  //       }
  //       return acc;
  //     }, []);
  //     const offices = await Promise.all(
  //       warehouses.map((warehouse) =>
  //         this.getResourceFromBsale(`/v1/offices/${warehouse}.json`),
  //       ),
  //     );
  //     // upsert warehouses
  //     await Promise.all(
  //       offices.map((office) =>
  //         this.warehouseRepository.upsertWarehouse({
  //           name: office.name,
  //           code: office.name.toLowerCase().replace(/\s/g, '-'),
  //           officeId: office.id,
  //           status: true,
  //           updatedAt: new Date(),
  //         }),
  //       ),
  //     );
  //     // get all warehoues from db
  //     const warehousesDb = await this.warehouseRepository.getWarehouses({
  //       page: 1,
  //       rows: 1000,
  //     });
  //     const { data: warehouseInstances } = warehousesDb;
  //     // upsert stocks
  //     for (const stock of stocks) {
  //       const warehouseSelected = warehouseInstances.find(
  //         (warehouse) => warehouse.officeId === stock.office.id,
  //       );
  //       if (!warehouseSelected) continue;
  //       const variantSelected = variantsDb.find(
  //         (variant) =>
  //           variant.externalVariantId === stock.variant.id.toString(),
  //       );
  //       if (!variantSelected) continue;
  //       // search if stock exists
  //       const stockExists = await this.stockRepository.getStockByArgs({
  //         variantId: variantSelected.id,
  //         warehouseId: warehouseSelected.id,
  //       });
  //       if (stockExists) {
  //         // update stock bsale
  //         await this.stockRepository.updateStock({
  //           id: stockExists.id,
  //           externalQuantity: stock.quantity,
  //           externalQuantityAvailable: stock.quantityAvailable,
  //           externalQuantityLastUpdated: new Date(),
  //           externalQuantityReserved: stock.quantityReserved,
  //           status: true,
  //           sku: variantSelected.code,
  //         });
  //         continue;
  //       }
  //       // create stock
  //       await this.stockRepository.createStock({
  //         code: stock.id,
  //         externalQuantity: stock.quantity,
  //         externalQuantityAvailable: stock.quantityAvailable,
  //         externalQuantityLastUpdated: new Date(),
  //         externalQuantityReserved: stock.quantityReserved,
  //         qty: 0,
  //         variantId: variantSelected.id,
  //         warehouseId: warehouseSelected.id,
  //         alertStock: 0,
  //         status: true,
  //         sku: variantSelected.code,
  //       });
  //     }
  //   } catch (error) {
  //     console.log(
  //       '🚀 ~ file: bsale.service.ts:217 ~ BsaleService ~ syncBsale ~ error:',
  //       error,
  //     );
  //   }
  // }
  async getBsaleDocuments(initDate: Date, endDate: Date) {
    console.log(
      '🚀 ~ file: bsale.service.ts:232 ~ BsaleService ~ getDocuments ~ endDate:',
      endDate,
    );
    console.log(
      '🚀 ~ file: bsale.service.ts:232 ~ BsaleService ~ getDocuments ~ initDate:',
      initDate,
    );
    try {
      // turn date to timestamp
      const initDateTimestamp = Math.floor(initDate.getTime() / 1000);
      const endDateTimestamp = Math.floor(endDate.getTime() / 1000);
      const emissiondaterange = `[${initDateTimestamp},${endDateTimestamp}]`;
      // https://api.bsale.cl/v1/stocks/receptions.json?limit=50&offset=0&emissiondaterange=[1414800000,1417391990]
      const data = await this.getResourceFromBsale(
        `v1/documents.json?limit=50&emissiondaterange=${emissiondaterange}`,
      );
      console.log(
        '🚀 ~ file: bsale.service.ts:242 ~ BsaleService ~ getDocuments ~ data.count :',
        data.count,
      );
      let offset = 0;
      const totalItems = data.count;
      const totalPages = Math.ceil(totalItems / 50);
      const paginationIterator: number[] = [];
      for (let currentPage = 1; currentPage <= totalPages; currentPage++) {
        paginationIterator.push(offset);
        offset += 50;
      }
      for (const offSetItem of paginationIterator) {
        const dataBsale = await this.getResourceFromBsale(
          `v1/documents.json?expand=[document_type,client]&limit=50&offset=${offSetItem}&emissiondaterange=${emissiondaterange}`,
        );
        console.log(
          '🚀 ~ file: bsale.service.ts:251 ~ BsaleService ~ getBsaleDocuments ~ offSetItem:',
          offSetItem,
        );
        console.log(
          '🚀 ~ file: bsale.service.ts:257 ~ BsaleService ~ getDocuments ~ dataBsale:',
          dataBsale.items.length,
        );
        for (const documentBsale of dataBsale.items) {
          // check document on db exist
          const documentDb = await this.invoiceRepository.getInvoiceByArgs({
            idBsale: documentBsale.id.toString(),
          });
          if (documentDb) {
            continue;
          }
          // get items details
          documentBsale.details = await this.getUrlFromBsale(
            `${documentBsale.details.href}?limit=50`,
          );
          await this.invoiceRepository.createInvoice({
            idBsale: documentBsale.id.toString(),
            originalData: documentBsale as any,
            invoiceDate: new Date(documentBsale.emissionDate * 1000),
          });
        }
      }
      return { error: null };
    } catch (error) {
      console.log(
        '🚀 ~ file: bsale.service.ts:74 ~ BsaleService ~ getDocuments ~ error:',
        error,
      );
      return { error: error.message };
    }
  }
  async createOutDocument(documentBsale: any, warehouseId: Types.ObjectId) {
    try {
      const { details } = documentBsale;
      const { items } = details;
      // check document on db exist
      const documentDb = await this.outInvoiceRepository.getOutInvoiceByArgs({
        idBsale: documentBsale.id,
      });
      if (documentDb && documentDb.isProcessStarted) {
        throw new Error('Documento ya fue procesado');
      }
      const itemsTransformed: Items[] = [];
      const bsaleConfig = await this.bsaleConfigRepository.getBsaleConfig();
      if (!bsaleConfig) throw new Error('No existe configuracion de bsale');
      for (const itemsIteration of items) {
        // remove delivery sku
        const skuDeliveryExists = bsaleConfig.skuDeliveryItemIds.includes(
          itemsIteration.variant.id.toString(),
        );
        if (skuDeliveryExists) {
          continue;
        }
        const variantDb = await this.variantRepository.getVariantByArgs({
          externalVariantId: itemsIteration.variant.id.toString(),
        });
        if (!variantDb) {
          throw new Error('No existe variante');
        }
        const stockDb = await this.stockRepository.getStockByArgs({
          variantId: variantDb.id,
          warehouseId,
        });
        if (!stockDb) {
          // TODO: crear stock en lugar de tirar error
          throw new Error('No existe stock');
        }
        itemsTransformed.push({
          stockId: stockDb.id,
          sku: variantDb.code,
          isReadyToDiscountProcess: false,
          id: new Types.ObjectId(itemsIteration.id),
          stockQty: 0,
          stockBarcodes: [],
          productType: ProductTypeEnum.UNIT,
          barcodeMandatory: false,
          movementType: OutInvoiceMovementTypeEnum.OUT_STOCK,
        });
      }
      if (documentDb) {
        // TODO: return updated document instead mongoose output
        const updatedDocument =
          await this.outInvoiceRepository.updateOutInvoice({
            id: documentDb.id,
            originalData: documentBsale as any,
            items: itemsTransformed,
            invoiceDocumentType: documentBsale.document_type.name,
            invoiceNumber: documentBsale.number.toString(),
            urlPublicView: documentBsale.urlPublicView,
          });
        return {
          status: StatusEnum.OK,
          message: 'Documento actualizado',
          data: updatedDocument,
        };
      }
      const newDocument = await this.outInvoiceRepository.createInvoice({
        originalData: documentBsale as any,
        isReadyToDiscountProcess: false,
        items: itemsTransformed,
        warehouseId: warehouseId,
      });
      return {
        status: StatusEnum.OK,
        message: 'Documento de salida creado',
        data: newDocument,
      };
    } catch (error) {
      console.log(
        '🚀 ~ file: bsale.service.ts:354 ~ BsaleService ~ createOutDocument ~ error:',
        error,
      );
      return {
        status: StatusEnum.ERROR,
        message: error.message,
        data: null,
      };
    }
  }
  async createInDocument(documentBsale: any, warehouseId: Types.ObjectId) {
    try {
      console.log('START CREATE IN DOCUMENT');
      const { details } = documentBsale;
      const { items } = details;
      // check document on db exist
      const documentDb = await this.inInvoiceRepository.getInvoiceByArgs({
        idBsale: documentBsale.id,
      });
      if (documentDb && documentDb.isProcessStarted) {
        throw new Error('Documento ya esta siendo procesado');
      }
      const itemsTransformed: ItemsInInvoice[] = [];
      const bsaleConfig = await this.bsaleConfigRepository.getBsaleConfig();
      if (!bsaleConfig) throw new Error('No existe configuracion de bsale');
      for (const itemsIteration of items) {
        // remove delivery sku
        const skuDeliveryExists = bsaleConfig.skuDeliveryItemIds.includes(
          itemsIteration.variant.id.toString(),
        );
        if (skuDeliveryExists) {
          continue;
        }
        const variantDb = await this.variantRepository.getVariantByArgs({
          externalVariantId: itemsIteration.variant.id.toString(),
        });
        if (!variantDb) {
          throw new Error('No existe variante');
        }
        const stockDb = await this.stockRepository.getStockByArgs({
          variantId: variantDb.id,
          warehouseId,
        });
        if (!stockDb) {
          // TODO: crear stock en lugar de tirar error
          throw new Error('No existe stock');
        }
        itemsTransformed.push({
          stockId: stockDb.id,
          sku: variantDb.code,
          qty: itemsIteration.quantity,
          isReadyToAddedProcess: false,
          barCodes: [],
        });
      }
      if (documentDb) {
        // TODO: return updated document instead mongoose output
        const updatedDocument = await this.inInvoiceRepository.updateInvoice({
          id: documentDb.id,
          originalData: documentBsale as any,
          items: itemsTransformed,
          invoiceDocumentType: documentBsale.document_type.name,
          invoiceNumber: documentBsale.number.toString(),
          urlPublicView: documentBsale.urlPublicView,
        });
        return {
          status: StatusEnum.OK,
          message: 'Documento actualizado',
          data: updatedDocument,
        };
      }
      const newDocument = await this.inInvoiceRepository.createInvoice({
        idBsale: documentBsale.id,
        originalData: documentBsale as any,
        isReadyToAddToStockProcess: false,
        status: true,
        items: itemsTransformed,
        invoiceDocumentType: documentBsale.document_type.name,
        invoiceNumber: documentBsale.number.toString(),
        urlPublicView: documentBsale.urlPublicView,
      });
      return {
        status: StatusEnum.OK,
        message: 'Documento de entrada creado',
        data: newDocument,
      };
    } catch (error) {
      console.log(
        '🚀 ~ file: bsale.service.ts:354 ~ BsaleService ~ createOutDocument ~ error:',
        error,
      );
      return {
        status: StatusEnum.ERROR,
        message: error.message,
        data: null,
      };
    }
  }
  async processDocument(webhookDto: WebhookDto) {
    try {
      const { action, cpnId, officeId, resource, resourceId, topic } =
        webhookDto;
      const bsaleConfig = await this.bsaleConfigRepository.getBsaleConfig();
      if (!bsaleConfig) throw new Error('No existe configuracion de bsale');
      const documentBsale = await this.getResourceFromBsale(
        `v1${resource}?expand=[details,document_types,payments]`,
      );
      const { document_type } = documentBsale;
      const { id } = document_type;
      const outInvoiceCode = bsaleConfig.outInvoiceCodes.find(
        (code) => code === id.toString(),
      );
      const warehouses = await this.warehouseRepository.getWarehouses({
        page: 1,
        rows: 1000,
      });
      // get warehouse
      const warehouseSelected = warehouses.data.find(
        (warehouse) => warehouse.officeId === officeId,
      );
      if (!warehouseSelected) {
        throw new Error('No existe almacen');
      }
      if (outInvoiceCode) {
        return this.createOutDocument(documentBsale, warehouseSelected.id);
      } else {
        throw new Error('no se encontro el tipo de documento');
      }
    } catch (error) {
      console.log(
        '🚀 ~ file: bsale.service.ts:536 ~ BsaleService ~ processDocument ~ error:',
        error,
      );
      return {
        status: StatusEnum.ERROR,
        message: error.message,
        data: null,
      };
    }
  }
  async getBsaleInvoices(dateInit: Date, dateFin: Date) {
    const invoices = await this.invoiceRepository.getInvoices(
      dateInit,
      dateFin,
    );
    return {
      data: invoices,
      count: invoices.length,
    };
  }
  async getStockReception(dateInit: Date, dateFin: Date) {
    try {
      // get variants and stocks from bsale
      const stockReceptionBsale = await this.getStockReceptionsBsale(
        dateInit,
        dateFin,
      );
      // get all warehoues from db
      const warehousesDb = await this.warehouseRepository.getWarehouses({
        page: 1,
        rows: 1000,
      });
      const { data: warehouseInstances } = warehousesDb;
      for (const stock of stockReceptionBsale) {
        const session = await this.connection.startSession();
        session.startTransaction();
        try {
          // check if all has serial numbers
          const allHasSerialNumbers = stock.details.items.every(
            (item) => item.serialNumber,
          );
          if (!allHasSerialNumbers)
            throw new Error(
              `No tiene serial numbers el sotck reception ${stock.id}`,
            );
          // search if stock exists
          const stockReceptionExists =
            await this.stockReceptionRepository.getStockReceptionByArgs({
              idBsale: stock.id.toString(),
            });
          if (stockReceptionExists)
            throw new Error(`Stock reception exists ${stock.id}`);
          // group variants
          const items = stock.details.items.reduce((acc, item) => {
            const variantId = item.variant.id.toString();
            if (!acc[variantId]) {
              acc[variantId] = {
                qty: item.quantity,
                barCodes: [item.serialNumber],
              };
            } else {
              acc[variantId].qty = acc[variantId].qty + item.quantity;
              acc[variantId].barCodes.push(item.serialNumber);
            }
            return acc;
          }, {});
          // get variants
          const variants = [];
          for (const item in items) {
            const variantInstance =
              await this.variantRepository.getVariantByArgs({
                externalVariantId: item,
              });
            if (!variantInstance)
              throw new Error(`No se encontró variante ${item}`);
            variants.push(variantInstance);
            items[item].variantId = variantInstance.id.toString();
          }
          const warehouse = warehouseInstances.find(
            (warehouse) =>
              warehouse.officeId.toString() === stock.office.id.toString(),
          );
          if (!warehouse) {
            console.log(
              `getStockReception NO SE ENCONTRO ALMACEN OFFICEID: ${stock.office.id}`,
            );
            throw new Error('No se encontró almacen');
          }
          // get stocks and update them
          const itemsFinal = [];
          for (const stockItemName in items) {
            const stockInstance = await this.stockRepository.getStockByArgs({
              variantId: items[stockItemName].variantId,
              warehouseId: warehouse.id.toString(),
            });
            if (!stockInstance)
              throw new Error(`No existe stock ${stockItemName}`);
            // update stock
            const stockBefore = stockInstance.qty;
            const stockAfter = stockBefore + items[stockItemName].qty;
            const stockBarCodesBefore = stockInstance.stockBarCodes;
            // remove duplicates
            const stockBarCodesAfter = [
              ...stockBarCodesBefore,
              ...items[stockItemName].barCodes,
            ];

            await this.stockRepository.updateStock(
              {
                id: stockInstance.id.toString(),
                qty: stockAfter,
                stockBarCodes: stockBarCodesAfter,
              },
              session,
            );
            // remove invoice barcodes from another invoices
            await this.outInvoiceRepository.removeBarcodesFromOutInvoices(
              items[stockItemName].barCodes,
              [],
              session,
            );
            // create stock history
            await this.stockHistoryRepository.createStockHistory(
              {
                action: StockActionEnum.IN,
                barCodes: items[stockItemName].barCodes,
                barCodesAfter: stockBarCodesAfter,
                barCodesBefore: stockBarCodesBefore,
                stockId: stockInstance.id.toString(),
                qtyBefore: stockBefore,
                qtyAfter: stockAfter,
                invoiceId: stock.documentNumber || null,
                qtyMovment: items[stockItemName].qty,
                productType: ProductTypeEnum.UNIT,
                batchsBefore: [],
                batchsAfter: [],
              },
              session,
            );
            itemsFinal.push({
              stockId: stockInstance.id.toString(),
              qty: items[stockItemName].qty,
              barCodes: items[stockItemName].barCodes,
              isReadyToAddedProcess: true,
              sku: stockInstance.sku,
            });
          }
          // create stock
          await this.stockReceptionRepository.createStockReception(
            {
              originalData: stock,
              //idBsale: stock.id.toString(),
              isReadyToAddToStockProcess: true,
              isStockAdded: true,
              isProcessStarted: true,
              stockAddedDate: new Date(),
              items: itemsFinal,
              note: stock.note || null,
              invoiceNumber: stock.documentNumber || null,
              warehouseId: warehouse.id.toString(),
            },
            session,
          );
          await session.commitTransaction();
          session.endSession();
        } catch (error) {
          await session.abortTransaction();
          session.endSession();
          console.log(
            '🚀 ~ file: bsale.service.ts:683 ~ BsaleService ~ getStockReception ~ error:',
            error,
          );
        }
      }
    } catch (error) {
      console.log(
        '🚀 ~ file: bsale.service.ts:217 ~ BsaleService ~ syncBsale ~ error:',
        error,
      );
    }
  }
}
