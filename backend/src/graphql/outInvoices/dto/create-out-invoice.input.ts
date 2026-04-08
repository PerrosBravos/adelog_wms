import { InputType, Field, ID, Float } from '@nestjs/graphql';
import { Types } from 'mongoose';
import { OutInvoiceMovementTypeEnum, ProductTypeEnum } from 'src/common/enums';

@InputType()
export class ItemOutInvoiceInput {
  @Field(() => ID!)
  stockId: Types.ObjectId;
  @Field(() => String!)
  sku: string;
  @Field(() => Number!)
  stockQty: number;
  @Field(() => [String!]!)
  stockBarcodes: string[];
  @Field(() => ProductTypeEnum!)
  productType: ProductTypeEnum;
  @Field(() => Boolean!)
  barcodeMandatory: boolean;
  @Field(() => Float, { nullable: true })
  width?: number;
  @Field(() => Float, { nullable: true })
  length?: number;
  @Field(() => Float, { nullable: true })
  height?: number;
  @Field(() => Float, { nullable: true })
  weight?: number;
  @Field(() => OutInvoiceMovementTypeEnum!)
  movementType: OutInvoiceMovementTypeEnum;
  @Field(() => ID, { nullable: true })
  batchId?: Types.ObjectId | null;
}

@InputType()
export class CreateOutInvoiceInput {
  @Field(() => String, { nullable: true })
  externalId?: string;
  @Field(() => [ItemOutInvoiceInput!]!)
  items: ItemOutInvoiceInput[];
  @Field(() => ID!)
  warehouseId: Types.ObjectId;
}
