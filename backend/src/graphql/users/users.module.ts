import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersResolver, UserResolver } from './users.resolver';
import { UserModule } from 'src/database/user/user.module';
import { UserRepository } from 'src/database/user/user.repository';
import { RoleModule } from 'src/database/role/role.module';
import { RoleRepository } from 'src/database/role/role.repository';

@Module({
  imports: [UserModule, RoleModule],
  providers: [
    UsersResolver,
    UserResolver,
    UsersService,
    UserRepository,
    RoleRepository,
  ],
})
export class UsersModule {}
