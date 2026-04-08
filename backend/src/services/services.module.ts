import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { ConfigModule } from '@nestjs/config';
import { KameService } from './kame.service';
import { ERP_SERVICE } from 'src/common/constants';

@Module({
  imports: [HttpModule, ConfigModule],
  providers: [
    {
      provide: ERP_SERVICE,
      useClass: KameService,
    },
  ],
  exports: [ERP_SERVICE],
})
export class ServicesModule {}
