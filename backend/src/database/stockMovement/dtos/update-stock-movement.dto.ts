import { Types } from 'mongoose';
import { ItemStockMovement } from '../stockMovement.model';

export class UpdateStockMovementInput {
  id: Types.ObjectId;
  items: ItemStockMovement[];
  invoiceNumber: string;
  note: string;
  isProcessStarted: boolean;
  isStockMoved: boolean;
  stockMovementDate: Date;
  warehouseOriginId: Types.ObjectId;
  warehouseDestinationId: Types.ObjectId;
}
