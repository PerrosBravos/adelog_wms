import { Module } from '@nestjs/common';
import { CategoriesService } from './categories.service';
import { CategoriesResolver } from './categories.resolver';
import { CategoryModule } from 'src/database/category/category.module';
import { VariantModule } from 'src/database/variant/variant.module';

@Module({
  imports: [CategoryModule, VariantModule],
  providers: [CategoriesService, CategoriesResolver],
  exports: [CategoriesService],
})
export class CategoriesModule {}
