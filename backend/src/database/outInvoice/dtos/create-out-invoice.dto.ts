import { Types } from 'mongoose';
import { Items } from '../outInvoice.model';

export class CreateOutInvoiceInput {
  externalId?: string;
  originalData: JSON;
  isReadyToDiscountProcess?: boolean;
  items: Items[];
  note?: string;
  warehouseId: Types.ObjectId;
}
