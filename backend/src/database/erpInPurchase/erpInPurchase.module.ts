import { Module } from '@nestjs/common';
import { ErpInPurchaseRepository } from './erpInPurchase.repository';

@Module({
  providers: [ErpInPurchaseRepository],
  exports: [ErpInPurchaseRepository],
})
export class ErpInPurchaseModule {}
