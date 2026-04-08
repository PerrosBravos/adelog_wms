import { Types } from 'mongoose';
import { ItemInInvoice } from '../inInvoice.model';

export class UpdateInInvoiceInput {
  id: Types.ObjectId;
  originalData: JSON;
  items: ItemInInvoice[];
  invoiceNumber: string;
  invoiceDocumentType: string;
  urlPublicView: string;
}
