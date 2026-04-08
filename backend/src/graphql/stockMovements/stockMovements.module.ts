import { Module } from '@nestjs/common';
import { StockMovementsService } from './stockMovements.service';
import { StockMovementsResolver } from './stockMovements.resolver';

import { StockModule } from 'src/database/stock/stock.module';
import { WarehouseModule } from 'src/database/warehouse/warehouse.module';
import { StockMovementModule } from 'src/database/stockMovement/stockMovement.module';

@Module({
  imports: [StockModule, WarehouseModule, StockMovementModule],
  providers: [StockMovementsResolver, StockMovementsService],
})
export class StockMovementsModule {}
