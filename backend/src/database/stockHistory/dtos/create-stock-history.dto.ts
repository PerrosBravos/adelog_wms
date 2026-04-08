import { Types } from 'mongoose';
import { ProductTypeEnum, StockActionEnum } from 'src/common/enums';

export class CreateStockHistoryInput {
  stockId: Types.ObjectId | string;
  productType: ProductTypeEnum;
  qtyMovment: number;
  action: StockActionEnum;
  qtyBefore: number;
  qtyAfter: number;
  barCodes: string[];
  barCodesBefore: string[];
  barCodesAfter: string[];
  invoiceId?: Types.ObjectId | string | null;
  warehouseOriginId?: Types.ObjectId | string | null;
  warehouseDestinationId?: Types.ObjectId | string | null;
  batchsBefore: string[];
  batchsAfter: string[];
}
