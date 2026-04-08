import { Module } from '@nestjs/common';
import { ProductsService } from './products.service';
import { ProductsResolver } from './products.resolver';
import { VariantModule } from 'src/database/variant/variant.module';

import { VariantRepository } from 'src/database/variant/variant.repository';
import { WarehouseModule } from 'src/database/warehouse/warehouse.module';
import { StockModule } from 'src/database/stock/stock.module';

@Module({
  imports: [VariantModule, WarehouseModule, StockModule],
  providers: [ProductsResolver, ProductsService, VariantRepository],
})
export class ProductsModule {}
