import { ObjectType, Field } from '@nestjs/graphql';
import { StatusEnum } from 'src/common/enums';
import { User } from 'src/database/user/user.model';
import { Role } from 'src/database/role/role.model';
import { PaginatedQueryResponse } from 'src/graphql/generics/response.generic';

@ObjectType('User', { description: 'User Entity' })
export class UserEntity extends User {
  @Field(() => Role, { nullable: true })
  roleInfo: Role;
}

@ObjectType({ description: 'Login Response' })
export class LoginResponse {
  @Field(() => StatusEnum, { nullable: false })
  status: StatusEnum;
  @Field(() => String)
  message: string;
  @Field(() => String, { nullable: true })
  data: string;
}

@ObjectType({ description: 'User Response' })
export class UserResponse {
  @Field(() => StatusEnum, { nullable: false })
  status: StatusEnum;
  @Field(() => String)
  message: string;
  @Field(() => UserEntity, { nullable: true })
  data: UserEntity;
}

@ObjectType({ description: 'Users Response paginated' })
export class UsersResponse extends PaginatedQueryResponse(UserEntity) {}
