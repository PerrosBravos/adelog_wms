import { Module } from '@nestjs/common';
import { InInvoiceRepository } from './inInvoice.repository';

@Module({
  providers: [InInvoiceRepository],
  exports: [InInvoiceRepository],
})
export class InInvoiceModule {}
