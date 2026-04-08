import { Types } from 'mongoose';
import { InputType, Field, ID } from '@nestjs/graphql';

@InputType()
export class UpdateErpOutOrderDto {
  @Field(() => ID)
  id: Types.ObjectId;

  @Field(() => String, { nullable: true })
  externalId?: string;

  @Field(() => String, { nullable: true })
  documentType?: string;

  @Field(() => String, { nullable: true })
  rut?: string;

  @Field(() => String, { nullable: true })
  idFolio?: string;

  @Field(() => String, { nullable: true })
  socialReason?: string;

  @Field(() => Date, { nullable: true })
  date?: Date;

  @Field(() => String, { nullable: true })
  sku?: string;

  @Field(() => [UpdateErpOutOrderItemDto], { nullable: true })
  items?: UpdateErpOutOrderItemDto[];

  @Field(() => String, { nullable: true })
  externalWarehouse?: string;

  @Field(() => ID, { nullable: true })
  outInvoiceId?: Types.ObjectId | null;

  @Field(() => Date, { nullable: true })
  assignedAt?: Date | null;
}

@InputType()
export class UpdateErpOutOrderItemDto {
  @Field(() => String, { nullable: true })
  sku?: string;

  @Field(() => String, { nullable: true })
  description?: string;

  @Field(() => Number, { nullable: true })
  qty?: number;

  @Field(() => Number, { nullable: true })
  priceUnit?: number;

  @Field(() => Number, { nullable: true })
  discount?: number;

  @Field(() => Number, { nullable: true })
  total?: number;

  @Field(() => String, { nullable: true })
  unitMeasure?: string;

  @Field(() => String, { nullable: true })
  unitBusiness?: string;

  @Field(() => Number, { nullable: true })
  discountPercentage?: number;
}
