import { Types } from 'mongoose';

export class RemoveBarcodesDto {
  id: Types.ObjectId;
  items: {
    stockId: Types.ObjectId;
    barCodes: string[];
  }[];
}
