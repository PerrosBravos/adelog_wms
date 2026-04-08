import { Types } from 'mongoose';
import { ProductTypeEnum } from 'src/common/enums';
import { NewBatch } from './update-stock.dto';

export class CreateStockInput {
  alertStock?: number;
  code: string;
  sku: string;
  qty: number;
  warehouseId: Types.ObjectId;
  variantId: Types.ObjectId;
  externalQuantity: number;
  externalQuantityReserved: number;
  externalQuantityAvailable: number;
  externalQuantityLastUpdated: Date;
  status?: boolean;
  productType: ProductTypeEnum;
  barcodeMandatory: boolean;
  stockBarCodes?: string[] | null;
  batches?: NewBatch[] | null;
}
