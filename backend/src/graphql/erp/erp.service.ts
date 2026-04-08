import { Inject, Injectable } from '@nestjs/common';
import { ErpOutOrderRepository } from 'src/database/erpOutOrder/erpOutOrder.repository';
import { ErpInPurchaseRepository } from 'src/database/erpInPurchase/erpInPurchase.repository';
import { KameSaleTypeEnum, StatusEnum } from 'src/common/enums';
import { GetErpOutOrdersInput } from './dto/get-erpOutOrders.input';
import { GetErpInPurchaseOrdersInput } from './dto/get-erp-in-purchase-orders.input';
import { AssignOutInvoiceInput } from './dto/assign-out-invoice.input';
import { AssignStockReceptionInput } from './dto/assign-stock-reception.input';
import { Types } from 'mongoose';
import { ErpService as ErpServiceIntegration } from 'src/services/erp.service';
import { GetKameSaleInput } from './dto/get-kame-sale.input';
import { GetKamePurchaseInput } from './dto/get-kame-purchase.input';
import { ERP_SERVICE } from 'src/common/constants';

@Injectable()
export class ErpService {
  constructor(
    private readonly erpOutOrderRepository: ErpOutOrderRepository,
    private readonly erpInPurchaseRepository: ErpInPurchaseRepository,
    @Inject(ERP_SERVICE) private readonly kameService: ErpServiceIntegration,
  ) {}

  async getErpOutOrders(inputPagination: GetErpOutOrdersInput) {
    try {
      const erpOutOrders = await this.erpOutOrderRepository.getErpOutOrders({
        ...inputPagination,
        filter: inputPagination.filter
          ? {
              $or: [
                {
                  externalId: { $regex: inputPagination.filter, $options: 'i' },
                },
                {
                  documentType: {
                    $regex: inputPagination.filter,
                    $options: 'i',
                  },
                },
                {
                  socialReason: {
                    $regex: inputPagination.filter,
                    $options: 'i',
                  },
                },
                { idFolio: { $regex: inputPagination.filter, $options: 'i' } },
              ],
            }
          : {},
      });
      return {
        ...erpOutOrders,
        status: StatusEnum.OK,
        message: 'ERP Out Orders encontrados',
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

  async getErpOutOrderById(id: Types.ObjectId) {
    try {
      const erpOutOrder =
        await this.erpOutOrderRepository.getErpOutOrderById(id);
      if (!erpOutOrder) throw new Error('ERP Out Order no encontrado');
      return {
        data: erpOutOrder,
        status: StatusEnum.OK,
        message: 'ERP Out Order encontrado',
      };
    } catch (error) {
      return {
        status: StatusEnum.ERROR,
        message: error.message,
        data: null,
      };
    }
  }

  async assignOutInvoice(input: AssignOutInvoiceInput) {
    try {
      // Verificar que el ErpOutOrder existe
      const erpOutOrder = await this.erpOutOrderRepository.getErpOutOrderById(
        input.erpOutOrderId,
      );
      if (!erpOutOrder) {
        throw new Error('ERP Out Order no encontrado');
      }

      // Verificar que no esté ya asignado
      if (erpOutOrder.outInvoiceId) {
        throw new Error(
          'Este ERP Out Order ya está asignado a una factura de salida',
        );
      }

      // Actualizar el ErpOutOrder con el outInvoiceId y la fecha actual
      const updatedErpOutOrder =
        await this.erpOutOrderRepository.updateErpOutOrder({
          id: input.erpOutOrderId,
          outInvoiceId: input.outInvoiceId,
          assignedAt: new Date(),
        });

      if (!updatedErpOutOrder) {
        throw new Error('Error al asignar la factura de salida');
      }

      return {
        data: updatedErpOutOrder,
        status: StatusEnum.OK,
        message: 'Factura de salida asignada exitosamente',
      };
    } catch (error) {
      return {
        status: StatusEnum.ERROR,
        message: error.message,
        data: null,
      };
    }
  }
  async getKameSale(input: GetKameSaleInput) {
    for (const saleType of Object.values(KameSaleTypeEnum)) {
      const kameSale = await this.kameService.getSale(input.idSale, saleType);
      if (kameSale) {
        const erpOutOrderExists =
          await this.erpOutOrderRepository.getErpOutOrderByArgs({
            externalId: kameSale.idFolio.toString(),
            documentType: kameSale.documentType,
          });
        if (erpOutOrderExists) {
          return {
            data: kameSale,
            status: StatusEnum.ERROR,
            message: `${saleType} en kame Folio: ${kameSale.idFolio} ya existe en el sistema`,
          };
        }
        if (kameSale.items.length === 0) {
          return {
            data: kameSale,
            status: StatusEnum.ERROR,
            message: `${saleType} en kame Folio: ${kameSale.idFolio} no tiene items con sku`,
          };
        }
        return {
          data: JSON.parse(kameSale.rawData),
          status: StatusEnum.OK,
          message: `${saleType} en kame Folio: ${kameSale.idFolio} encontrada`,
        };
      }
    }
    return {
      data: null,
      status: StatusEnum.ERROR,
      message: `Venta en kame Folio: ${input.idSale} no encontrado`,
    };
  }
  async createErpOutOrder(input: GetKameSaleInput) {
    for (const saleType of Object.values(KameSaleTypeEnum)) {
      const kameSale = await this.kameService.getSale(input.idSale, saleType);
      if (kameSale) {
        try {
          const erpOutOrder =
            await this.erpOutOrderRepository.createErpOutOrder({
              externalId: kameSale.idFolio.toString(),
              documentType: kameSale.documentType,
              idFolio: kameSale.idFolio.toString(),
              socialReason: kameSale.socialReason,
              date: new Date(kameSale.date),
              items: kameSale.items,
              externalWarehouse: kameSale.warehouse,
              outInvoiceId: null,
              assignedAt: null,
              createdBy: null,
              originalData: kameSale.rawData as any,
            });
          return {
            data: erpOutOrder,
            status: StatusEnum.OK,
            message: `${saleType} en kame Folio: ${kameSale.idFolio} creada`,
          };
        } catch (error) {
          console.log(
            '🚀 ~ erpOutOrder.service.ts:164 ~ ErpOutOrderService ~ createErpOutOrder ~ error:',
            error,
          );
          return {
            data: null,
            status: StatusEnum.ERROR,
            message: `${saleType} en kame Folio: ${kameSale.idFolio} ya existe en el sistema`,
          };
        }
      }
    }
  }

  // ErpInPurchase methods
  async getErpInPurchaseOrders(inputPagination: GetErpInPurchaseOrdersInput) {
    try {
      const erpInPurchases = await this.erpInPurchaseRepository.getErpInPurchases({
        ...inputPagination,
        filter: inputPagination.filter
          ? {
              $or: [
                {
                  externalId: { $regex: inputPagination.filter, $options: 'i' },
                },
                {
                  documentType: {
                    $regex: inputPagination.filter,
                    $options: 'i',
                  },
                },
                {
                  socialReason: {
                    $regex: inputPagination.filter,
                    $options: 'i',
                  },
                },
                { idFolio: { $regex: inputPagination.filter, $options: 'i' } },
              ],
            }
          : {},
      });
      return {
        ...erpInPurchases,
        status: StatusEnum.OK,
        message: 'ERP In Purchase Orders encontrados',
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

  async getErpInPurchaseById(id: Types.ObjectId) {
    try {
      const erpInPurchase =
        await this.erpInPurchaseRepository.getErpInPurchaseById(id);
      if (!erpInPurchase) throw new Error('ERP In Purchase no encontrado');
      return {
        data: erpInPurchase,
        status: StatusEnum.OK,
        message: 'ERP In Purchase encontrado',
      };
    } catch (error) {
      return {
        status: StatusEnum.ERROR,
        message: error.message,
        data: null,
      };
    }
  }

  async assignStockReception(input: AssignStockReceptionInput) {
    try {
      // Verificar que el ErpInPurchase existe
      const erpInPurchase = await this.erpInPurchaseRepository.getErpInPurchaseById(
        input.erpInPurchaseId,
      );
      if (!erpInPurchase) {
        throw new Error('ERP In Purchase no encontrado');
      }

      // Verificar que no esté ya asignado
      if (erpInPurchase.stockReceptionId) {
        throw new Error(
          'Este ERP In Purchase ya está asignado a una recepción de stock',
        );
      }

      // Actualizar el ErpInPurchase con el stockReceptionId y la fecha actual
      const updatedErpInPurchase =
        await this.erpInPurchaseRepository.updateErpInPurchase({
          id: input.erpInPurchaseId,
          stockReceptionId: input.stockReceptionId,
          assignedAt: new Date(),
        });

      if (!updatedErpInPurchase) {
        throw new Error('Error al asignar la recepción de stock');
      }

      return {
        data: updatedErpInPurchase,
        status: StatusEnum.OK,
        message: 'Recepción de stock asignada exitosamente',
      };
    } catch (error) {
      return {
        status: StatusEnum.ERROR,
        message: error.message,
        data: null,
      };
    }
  }

  async getKamePurchase(input: GetKamePurchaseInput) {
    try {
      const kamePurchase = await this.kameService.getPurchase(input.idPurchase);
      if (!kamePurchase) {
        return {
          data: null,
          status: StatusEnum.ERROR,
          message: `Compra en kame Folio: ${input.idPurchase} no encontrada`,
        };
      }

      const erpInPurchaseExists =
        await this.erpInPurchaseRepository.getErpInPurchaseByArgs({
          externalId: kamePurchase.idFolio.toString(),
          documentType: kamePurchase.documentType,
        });
      if (erpInPurchaseExists) {
        return {
          data: kamePurchase,
          status: StatusEnum.ERROR,
          message: `Compra en kame Folio: ${kamePurchase.idFolio} ya existe en el sistema`,
        };
      }
      if (kamePurchase.items.length === 0) {
        return {
          data: kamePurchase,
          status: StatusEnum.ERROR,
          message: `Compra en kame Folio: ${kamePurchase.idFolio} no tiene items con sku`,
        };
      }
      return {
        data: JSON.parse(kamePurchase.rawData),
        status: StatusEnum.OK,
        message: `Compra en kame Folio: ${kamePurchase.idFolio} encontrada`,
      };
    } catch (error) {
      return {
        data: null,
        status: StatusEnum.ERROR,
        message: error.message,
      };
    }
  }

  
  async createErpInPurchase(input: GetKamePurchaseInput) {
    try {
      const kamePurchase = await this.kameService.getPurchase(input.idPurchase);
      if (!kamePurchase) {
        return {
          data: null,
          status: StatusEnum.ERROR,
          message: `Compra en kame Folio: ${input.idPurchase} no encontrada`,
        };
      }

      const erpInPurchase =
        await this.erpInPurchaseRepository.createErpInPurchase({
          externalId: kamePurchase.idFolio.toString(),
          documentType: kamePurchase.documentType,
          idFolio: kamePurchase.idFolio.toString(),
          socialReason: kamePurchase.socialReason,
          date: new Date(kamePurchase.date),
          items: kamePurchase.items,
          stockReceptionId: null,
          assignedAt: null,
          createdBy: null,
          originalData: kamePurchase.rawData as any,
        });
      return {
        data: erpInPurchase,
        status: StatusEnum.OK,
        message: `Compra en kame Folio: ${kamePurchase.idFolio} creada`,
      };
    } catch (error) {
      console.log(
        '🚀 ~ erpInPurchase.service.ts ~ ErpService ~ createErpInPurchase ~ error:',
        error,
      );
      return {
        data: null,
        status: StatusEnum.ERROR,
        message: `Compra en kame Folio: ${input.idPurchase} ya existe en el sistema`,
      };
    }
  }
}
