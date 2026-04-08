import { ItemInInvoice } from '../inInvoice.model';

export class CreateInInvoiceInput {
  originalData: JSON;
  idBsale: string;
  isReadyToAddToStockProcess?: boolean;
  items: ItemInInvoice[];
  status?: boolean;
  invoiceNumber: string;
  invoiceDocumentType: string;
  urlPublicView: string;
}
