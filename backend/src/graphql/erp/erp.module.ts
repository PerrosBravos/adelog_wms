import { Module } from '@nestjs/common';
import { ErpResolver } from './erp.resolver';
import { ErpService } from './erp.service';
import { ErpOutOrderRepository } from 'src/database/erpOutOrder/erpOutOrder.repository';
import { ErpOutOrderModule } from 'src/database/erpOutOrder/erpOutOrder.module';
import { ServicesModule } from 'src/services/services.module';
import { ErpInPurchaseModule } from 'src/database/erpInPurchase/erpInPurchase.module';
import { ErpInPurchaseRepository } from 'src/database/erpInPurchase/erpInPurchase.repository';

@Module({
  imports: [ErpOutOrderModule, ErpInPurchaseModule, ServicesModule],
  providers: [ErpResolver, ErpService, ErpOutOrderRepository, ErpInPurchaseRepository],
  exports: [ErpService],
})
export class ErpModule {}
