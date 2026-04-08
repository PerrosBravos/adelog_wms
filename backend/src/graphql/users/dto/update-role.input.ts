import { InputType } from '@nestjs/graphql';
import { UpdateRoleDto } from 'src/database/role/dtos/update-role.dto';

@InputType()
export class UpdateRoleInput extends UpdateRoleDto {}
