import { Types } from 'mongoose';
import { Items } from '../outInvoice.model';

export class UpdateOutInvoiceInput {
  id: Types.ObjectId;
  originalData: JSON;
  items: Items[];
  invoiceNumber: string;
  invoiceDocumentType: string;
  urlPublicView: string;
}
