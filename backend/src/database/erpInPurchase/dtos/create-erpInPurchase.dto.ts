import { Types } from 'mongoose';
import { InputType, Field, ID } from '@nestjs/graphql';

@InputType()
export class CreateErpInPurchaseDto {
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

  @Field(() => [CreateErpInPurchaseItemDto])
  items: CreateErpInPurchaseItemDto[];

  @Field(() => String, { nullable: true })
  stockReceptionId?: Types.ObjectId | null;

  @Field(() => Date, { nullable: true })
  assignedAt?: Date | null;

  @Field(() => ID, { nullable: true })
  createdBy?: Types.ObjectId | null;

  originalData: JSON;
}

@InputType()
export class CreateErpInPurchaseItemDto {
  @Field(() => String)
  sku: string;

  @Field(() => String)
  description: string;

  @Field(() => Number)
  qty: number;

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
