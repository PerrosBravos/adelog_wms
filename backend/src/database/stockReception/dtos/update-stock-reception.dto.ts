import { Types } from 'mongoose';
import { ItemStockReception } from '../stockReception.model';

export class UpdateStockReceptionInput {
  id: Types.ObjectId;
  originalData: JSON;
  items: ItemStockReception[];
  invoiceNumber: string;
  invoiceDocumentType: string;
  urlPublicView: string;
}
