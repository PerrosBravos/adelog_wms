import { Module } from '@nestjs/common';
import { StockReceptionsService } from './stockReceptions.service';
import { StockReceptionsResolver } from './stockReceptions.resolver';

import { StockReceptionModule } from 'src/database/stockReception/stockReception.module';
import { StockModule } from 'src/database/stock/stock.module';
import { WarehouseModule } from 'src/database/warehouse/warehouse.module';
import { VariantModule } from 'src/database/variant/variant.module';

@Module({
  imports: [StockReceptionModule, StockModule, WarehouseModule, VariantModule],
  providers: [StockReceptionsResolver, StockReceptionsService],
})
export class StockReceptionsModule { }
