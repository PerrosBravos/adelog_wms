import { ProductTypeEnum } from 'src/common/enums';

export class UpsertVariantInput {
  externalVariantId?: string;
  externalProductId?: string;
  description?: string | null;
  code?: string;
  barcode?: string | null;
  originalData?: JSON;
  status?: boolean;
  updatedAt?: Date;
  productTitle?: string | null;
  category?: string | null;
  height?: number | null;
  length?: number | null;
  width?: number | null;
  weight?: number | null;
  productType?: ProductTypeEnum | null;
  barcodeMandatory?: boolean | null;
  defaultBatchHeight?: number | null;
  defaultBatchLength?: number | null;
  defaultBatchWidth?: number | null;
  defaultBatchWeight?: number | null;
}
