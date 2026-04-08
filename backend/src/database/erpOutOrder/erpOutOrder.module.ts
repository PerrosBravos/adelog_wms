import { Module } from '@nestjs/common';
import { ErpOutOrderRepository } from './erpOutOrder.repository';

@Module({
  providers: [ErpOutOrderRepository],
  exports: [ErpOutOrderRepository],
})
export class ErpOutOrderModule {}
