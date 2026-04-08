import { Module } from '@nestjs/common';
import { InvoiceRepository } from './invoice.repository';

@Module({
  providers: [InvoiceRepository],
  exports: [InvoiceRepository],
})
export class InvoiceModule {}
