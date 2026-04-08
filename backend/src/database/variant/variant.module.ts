import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { VariantRepository } from './variant.repository';
import { Variant, VariantSchema } from './variant.model';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Variant.name, schema: VariantSchema }]),
  ],
  providers: [VariantRepository],
  exports: [VariantRepository],
})
export class VariantModule {}
