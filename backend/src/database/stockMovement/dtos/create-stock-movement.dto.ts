import { Types } from 'mongoose';
import { ItemStockMovement } from '../stockMovement.model';

export class CreateStockMovementInput {
  isReadyToMoveStockProcess: boolean;
  items: ItemStockMovement[];
  note?: string | null;
  isProcessStarted: boolean;
  isStockMoved: boolean;
  stockMovementDate?: Date | null;
  warehouseOriginId: Types.ObjectId;
  warehouseDestinationId: Types.ObjectId;
}
