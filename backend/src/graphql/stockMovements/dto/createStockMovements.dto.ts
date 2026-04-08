import { InputType, Field, ID, Float } from '@nestjs/graphql';
import { Types } from 'mongoose';
import { MovementOperationEnum, ProductTypeEnum } from 'src/common/enums';

@InputType()
export class CreateStockMovementItemsInput {
  @Field(() => ID!)
  stockId: Types.ObjectId;
  @Field(() => String!)
  sku: string;
  @Field(() => Number!)
  stockQty: number;
  @Field(() => ID, { nullable: true, description: 'Batch id origin' })
  batchIdOrigin?: Types.ObjectId;
  @Field(() => ID, { nullable: true, description: 'Batch id destination' })
  batchIdDestination?: Types.ObjectId;
  @Field(() => MovementOperationEnum!)
  movementOperation: MovementOperationEnum;
  height?: number | null;
  @Field(() => Float, { nullable: true })
  length?: number | null;

  @Field(() => Float, { nullable: true })
  width?: number | null;
  @Field(() => Float, { nullable: true })
  weight?: number | null;
  @Field(() => ProductTypeEnum!)
  productType: ProductTypeEnum;
  @Field(() => Boolean!)
  barcodeMandatory: boolean;
}
@InputType()
export class CreateStockMovementInput {
  @Field(() => [CreateStockMovementItemsInput!]!)
  items: CreateStockMovementItemsInput[];
  @Field(() => ID!)
  warehouseOriginId: Types.ObjectId;
  @Field(() => ID!)
  warehouseDestinationId: Types.ObjectId;
}
