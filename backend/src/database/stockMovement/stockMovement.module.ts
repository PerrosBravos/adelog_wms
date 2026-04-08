import { Module } from '@nestjs/common';
import { StockMovementRepository } from './stockMovement.repository';

@Module({
  providers: [StockMovementRepository],
  exports: [StockMovementRepository],
})
export class StockMovementModule {}
