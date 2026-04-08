import { Module } from '@nestjs/common';
import { StockReceptionRepository } from './stockReception.repository';

@Module({
  providers: [StockReceptionRepository],
  exports: [StockReceptionRepository],
})
export class StockReceptionModule {}
