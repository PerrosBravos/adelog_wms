import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';
import { BaseDocument } from '../generic/base-document.generic';
import { ObjectType, Field, ID, Int } from '@nestjs/graphql';
import { WarehouseTypeEnum } from 'src/common/enums';

export type WarehouseDocument = HydratedDocument<Warehouse>;
@ObjectType('Warehouse', { description: 'Warehouse' })
@Schema({ timestamps: true, id: true })
export class Warehouse extends BaseDocument {
  @Field(() => ID!)
  id: Types.ObjectId;
  @Field(() => String!)
  @Prop()
  name: string;
  @Field(() => String!)
  @Prop()
  code: string;
  @Field(() => String!)
  @Prop()
  officeId: string;
  @Field(() => WarehouseTypeEnum, { nullable: true })
  @Prop({ default: WarehouseTypeEnum.SALES })
  warehouseType?: WarehouseTypeEnum;
  @Field(() => Boolean!)
  @Prop({ default: true })
  status: boolean;
  @Field(() => Int, { nullable: true })
  productCount?: number;
}

export const WarehouseSchema = SchemaFactory.createForClass(Warehouse);
