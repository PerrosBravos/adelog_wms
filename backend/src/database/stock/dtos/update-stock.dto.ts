import { Types } from 'mongoose';
class UpdateBatch {
  id: Types.ObjectId;
  batchBarcode?: string | null;
  stockQty?: number | null;
  stockBarCodes?: string[] | null;
  height?: number | null;
  length?: number | null;
  width?: number | null;
  weight?: number | null;
  delete: boolean;
}
export class NewBatch {
  id?: never;
  batchBarcode: string;
  stockQty: number;
  stockBarCodes: string[];
  height: number;
  length: number;
  width: number;
  weight: number;
}

export class UpdateStockInput {
  id: Types.ObjectId | string;
  alertStock?: number | null;
  qty?: number | null;
  sku?: string | null;
  externalQuantity?: number | null;
  externalQuantityReserved?: number | null;
  externalQuantityAvailable?: number | null;
  externalQuantityLastUpdated?: Date | null;
  status?: boolean | null;
  stockBarCodes?: string[] | null;
  batches?: (UpdateBatch | NewBatch)[];
}
