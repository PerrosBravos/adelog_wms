import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';
import { BaseDocument } from '../generic/base-document.generic';
import { Field, ID, ObjectType } from '@nestjs/graphql';

export type CategoryDocument = HydratedDocument<Category>;

@ObjectType('Category', { description: 'Category' })
@Schema({ timestamps: true, id: true })
export class Category extends BaseDocument {
  @Field(() => ID!)
  id: Types.ObjectId;

  @Field(() => String!)
  @Prop({ required: true, trim: true })
  name: string;
}

export const CategorySchema = SchemaFactory.createForClass(Category);

// Pre-save middleware to lowercase the name
CategorySchema.pre('save', function (next) {
  if (this.isModified('name')) {
    this.name = this.name.toLowerCase();
  }
  next();
});

// Pre-update middleware to lowercase the name
CategorySchema.pre(['updateOne', 'findOneAndUpdate'], function (next) {
  const update = this.getUpdate() as any;
  if (update && update.name) {
    update.name = update.name.toLowerCase();
  }
  next();
});
