import { UpdateUserDto } from '../../../database/user/dtos/update-user.dto';
import { InputType } from '@nestjs/graphql';

@InputType()
export class UpdateUserInput extends UpdateUserDto {}
