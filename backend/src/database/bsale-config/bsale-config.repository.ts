import { Model } from 'mongoose';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { BsaleConfig } from './bsale-config.model';

@Injectable()
export class BsaleConfigRepository {
  constructor(
    @InjectModel(BsaleConfig.name) private bsaleModel: Model<BsaleConfig>,
  ) {}

  async getBsaleConfig(): Promise<BsaleConfig | null> {
    const bsale = await this.bsaleModel.findOne({});
    return bsale || null;
  }
}
