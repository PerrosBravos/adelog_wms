import { Module } from '@nestjs/common';
import { InInvoicesService } from './inInvoices.service';
import { InInvoicesResolver } from './inInvoices.resolver';

import { WarehouseRepository } from 'src/database/warehouse/warehouse.repository';
import { StockRepository } from 'src/database/stock/stock.repository';
import { InInvoiceModule } from 'src/database/inInvoice/inInvoice.module';

@Module({
  imports: [InInvoiceModule],
  providers: [
    InInvoicesResolver,
    InInvoicesService,
    WarehouseRepository,
    StockRepository,
  ],
})
export class InInvoicesModule {}
