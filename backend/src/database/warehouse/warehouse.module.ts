import { Module } from '@nestjs/common';
import { WarehouseRepository } from './warehouse.repository';

@Module({
  providers: [WarehouseRepository],
  exports: [WarehouseRepository],
})
export class WarehouseModule {}
