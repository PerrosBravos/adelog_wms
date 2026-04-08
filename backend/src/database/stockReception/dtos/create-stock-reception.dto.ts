import { Types } from 'mongoose';
import { ItemStockReception } from '../stockReception.model';

export class CreateStockReceptionInput {
  originalData: JSON;
  isReadyToAddToStockProcess?: boolean;
  items: ItemStockReception[];
  status?: boolean;
  invoiceNumber?: string | null;
  note?: string | null;
  isProcessStarted?: boolean | null;
  isStockAdded?: boolean | null;
  stockAddedDate?: Date | null;
  warehouseId: Types.ObjectId;
  externalId?: string | null;
}
