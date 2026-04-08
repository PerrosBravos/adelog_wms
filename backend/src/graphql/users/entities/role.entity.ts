import { Field, ObjectType } from '@nestjs/graphql';
import { PagesEnum, StatusEnum } from 'src/common/enums';
import { Role } from 'src/database/role/role.model';
import { PaginatedQueryResponse } from 'src/graphql/generics/response.generic';
@ObjectType({ description: 'Roles Response paginated' })
export class RolesResponse extends PaginatedQueryResponse(Role) { }

@ObjectType({ description: 'Role Response' })
export class RoleResponse {
  @Field(() => StatusEnum, { nullable: false })
  status: StatusEnum;
  @Field(() => String)
  message: string;
  @Field(() => Role, { nullable: true })
  data: Role;
}

@ObjectType({ description: 'Role with user count' })
export class RoleWithCount {
  @Field(() => Role)
  role: Role;
  @Field(() => Number)
  usersCount: number;
}

@ObjectType({ description: 'Get Pages' })
export class PagesResponse {
  @Field(() => PagesEnum)
  page: PagesEnum;
  @Field(() => String)
  url: string;
  @Field(() => String)
  name: string;
}
