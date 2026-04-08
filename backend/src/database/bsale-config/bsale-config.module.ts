import { Module } from '@nestjs/common';
import { BsaleConfigRepository } from './bsale-config.repository';

@Module({
  providers: [BsaleConfigRepository],
  exports: [BsaleConfigRepository],
})
export class BsaleConfigModule {}
