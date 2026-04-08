import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';
import { BaseDocument } from '../generic/base-document.generic';
import { ObjectType, Field, ID, Float } from '@nestjs/graphql';
import { Warehouse } from '../warehouse/warehouse.model';
import { MovementOperationEnum, ProductTypeEnum } from 'src/common/enums';

@ObjectType()
@Schema({ _id: false })
export class ItemStockMovement {
  @Prop({ type: Types.ObjectId })
  @Field(() => ID!)
  id: Types.ObjectId;
  @Prop()
  @Field(() => ID!)
  stockId: Types.ObjectId;
  @Prop()
  @Field(() => String!)
  sku: string;
  @Prop()
  @Field(() => Number!)
  stockQty: number;
  @Prop()
  @Field(() => Boolean!)
  isReadyToMoveStockProcess: boolean;
  @Prop([String])
  @Field(() => [String!]!)
  stockBarcodes: string[];
  @Prop()
  @Field(() => ID, { nullable: true })
  batchIdOrigin?: Types.ObjectId | null;
  @Prop()
  @Field(() => ID, { nullable: true })
  batchIdDestination?: Types.ObjectId | null;
  @Prop()
  @Field(() => MovementOperationEnum!)
  movementOperation: MovementOperationEnum;
  @Field(() => Float, { nullable: true })
  @Prop({ type: Number })
  height?: number | null;

  @Field(() => Float, { nullable: true })
  @Prop({ type: Number })
  length?: number | null;

  @Field(() => Float, { nullable: true })
  @Prop({ type: Number })
  width?: number | null;
  @Field(() => Float, { nullable: true })
  @Prop({ type: Number })
  weight?: number | null;
  @Prop({ type: String })
  @Field(() => ProductTypeEnum!)
  productType: ProductTypeEnum;
  @Prop({ type: Boolean })
  @Field(() => Boolean!)
  barcodeMandatory: boolean;
}
export const ItemStockMovementSchema =
  SchemaFactory.createForClass(ItemStockMovement);

export type StockMovementDocument = HydratedDocument<StockMovement>;

@ObjectType('StockMovement')
@Schema({ timestamps: true, id: true })
export class StockMovement extends BaseDocument {
  @Field(() => ID!)
  id: Types.ObjectId;
  @Prop({ default: false })
  @Field(() => Boolean!)
  isReadyToMoveStockProcess: boolean;
  @Prop({ default: false })
  @Field(() => Boolean!)
  isProcessStarted: boolean;
  @Prop({ default: false })
  @Field(() => Boolean!)
  isStockMoved: boolean;
  @Prop({ default: null })
  @Field(() => Date, { nullable: true })
  stockMovementDate: Date | null;
  @Prop({ type: [ItemStockMovementSchema], default: [] })
  @Field(() => [ItemStockMovement!]!)
  items: ItemStockMovement[];
  @Prop({ default: null })
  @Field(() => String, { nullable: true })
  invoiceNumber: string | null;
  @Prop({ default: null })
  @Field(() => String, { nullable: true })
  note: string | null;
  @Prop({ type: Types.ObjectId, ref: Warehouse.name })
  @Field(() => ID!)
  warehouseOriginId: Types.ObjectId;
  @Prop({ type: Types.ObjectId, ref: Warehouse.name })
  @Field(() => ID!)
  warehouseDestinationId: Types.ObjectId;
  // FIELD RESOLVERS
  @Field(() => Warehouse, { nullable: true })
  warehouseOrigin?: Warehouse;
  @Field(() => Warehouse, { nullable: true })
  warehouseDestination?: Warehouse;
}
export const StockMovementSchema = SchemaFactory.createForClass(StockMovement);
