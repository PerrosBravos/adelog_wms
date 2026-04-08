import { Types } from 'mongoose';

export class AddBarcodesDto {
  id: Types.ObjectId;
  items: {
    stockId: Types.ObjectId;
    barCodes: string[];
  }[];
}
