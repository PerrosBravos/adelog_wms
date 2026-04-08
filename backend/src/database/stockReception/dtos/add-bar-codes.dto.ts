import { Types } from 'mongoose';

export class AddBarcodesDto {
  id: Types.ObjectId;
  items: {
    id: Types.ObjectId;
    barCodes: string[];
  }[];
}
