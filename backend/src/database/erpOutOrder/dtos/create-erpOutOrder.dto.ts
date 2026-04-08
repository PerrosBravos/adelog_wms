import { Types } from 'mongoose';
import { InputType, Field, ID } from '@nestjs/graphql';

@InputType()
export class CreateErpOutOrderDto {
  @Field(() => String)
  externalId: string;

  @Field(() => String)
  documentType: string;

  @Field(() => String, { nullable: true })
  rut?: string;

  @Field(() => String)
  idFolio: string;

  @Field(() => String)
  socialReason: string;

  @Field(() => Date)
  date: Date;

  @Field(() => [CreateErpOutOrderItemDto])
  items: CreateErpOutOrderItemDto[];

  @Field(() => String, { nullable: true })
  externalWarehouse?: string;

  @Field(() => ID, { nullable: true })
  outInvoiceId?: Types.ObjectId | null;

  @Field(() => Date, { nullable: true })
  assignedAt?: Date | null;

  @Field(() => ID, { nullable: true })
  createdBy?: Types.ObjectId | null;

  originalData: JSON;
}

@InputType()
export class CreateErpOutOrderItemDto {
  @Field(() => String)
  sku: string;

  @Field(() => String)
  description: string;

  @Field(() => Number)
  qty: number;

  @Field(() => Number)
  priceUnit?: number;

  @Field(() => Number)
  discount?: number;

  @Field(() => Number)
  total?: number;

  @Field(() => String)
  unitMeasure?: string;

  @Field(() => String)
  unitBusiness?: string;

  @Field(() => Number)
  discountPercentage?: number;
}
