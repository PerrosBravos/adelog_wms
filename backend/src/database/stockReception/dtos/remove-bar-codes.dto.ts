import { Types } from 'mongoose';

export class RemoveBarcodesDto {
  id: Types.ObjectId;
  items: {
    id: Types.ObjectId;
    barCodes: string[];
  }[];
}
