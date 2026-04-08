import { Module } from '@nestjs/common';
import { OutInvoicesService } from './outInvoices.service';
import { OutInvoicesResolver } from './outInvoices.resolver';

import { WarehouseRepository } from 'src/database/warehouse/warehouse.repository';
import { StockRepository } from 'src/database/stock/stock.repository';
import { OutInvoiceModule } from 'src/database/outInvoice/outInvoice.module';
import { WarehouseModule } from 'src/database/warehouse/warehouse.module';

@Module({
  imports: [OutInvoiceModule, WarehouseModule],
  providers: [
    OutInvoicesResolver,
    OutInvoicesService,
    WarehouseRepository,
    StockRepository,
  ],
})
export class OutInvoicesModule {}
