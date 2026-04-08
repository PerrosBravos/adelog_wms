import { ErpPurchase, ErpSale } from './types/erp.type';

export abstract class ErpService {
  abstract getSales(initDate: Date, endDate: Date): Promise<ErpSale[]>;
  abstract getSale(idSale: string, type: string): Promise<ErpSale>;
  abstract getPurchase(idPurchase: string): Promise<ErpPurchase>;
}
