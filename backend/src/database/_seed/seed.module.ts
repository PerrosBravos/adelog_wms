import { Module } from '@nestjs/common';
import { WarehouseModule } from '../warehouse/warehouse.module';
import { SeedRepository } from './seed.service';
import { StockModule } from '../stock/stock.module';
import { StockReceptionModule } from '../stockReception/stockReception.module';
import { OutInvoiceModule } from '../outInvoice/outInvoice.module';
import { VariantModule } from '../variant/variant.module';
import { StockHistoryModule } from '../stockHistory/stock.module';
import { InvoiceModule } from '../invoice/invoice.module';
import { InInvoiceModule } from '../inInvoice/inInvoice.module';
import { StockMovementModule } from '../stockMovement/stockMovement.module';
import { ServicesModule } from 'src/services/services.module';
@Module({
  imports: [
    WarehouseModule,
    StockModule,
    StockReceptionModule,
    OutInvoiceModule,
    VariantModule,
    StockHistoryModule,
    InvoiceModule,
    InInvoiceModule,
    StockMovementModule,
    ServicesModule,
  ],
  providers: [SeedRepository],
  exports: [SeedRepository],
})
export class SeedModule {}
