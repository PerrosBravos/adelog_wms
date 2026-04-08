import { InputType, Field, ID, Float } from '@nestjs/graphql';
import { Types } from 'mongoose';
import { ProductTypeEnum } from 'src/common/enums';

@InputType()
export class CreateStockReceptionItemsInput {
  @Field(() => ID, { nullable: true })
  stockId?: Types.ObjectId;
  @Field(() => ID, { nullable: true })
  productId?: Types.ObjectId;
  @Field(() => String!)
  sku: string;
  @Field(() => Number!)
  stockQty: number;
  @Field(() => [String!]!)
  stockBarcodes: string[];
  @Field(() => String, { nullable: true })
  batchBarcode?: string | null;
  @Field(() => Float, { nullable: true })
  height?: number | null;
  @Field(() => Float, { nullable: true })
  length?: number | null;
  @Field(() => Float, { nullable: true })
  width?: number | null;
  @Field(() => Float, { nullable: true })
  weight?: number | null;
  @Field(() => Boolean!)
  isReadyToAddedProcess: boolean;
  @Field(() => ProductTypeEnum!)
  productType: ProductTypeEnum;
}
@InputType()
export class CreateStockReceptionInput {
  @Field(() => String, { nullable: true })
  externalId?: string;
  @Field(() => [CreateStockReceptionItemsInput!]!)
  items: CreateStockReceptionItemsInput[];
  @Field(() => ID!)
  warehouseId: Types.ObjectId;
}
