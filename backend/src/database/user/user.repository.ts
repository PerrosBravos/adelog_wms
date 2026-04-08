import { Model, Types } from 'mongoose';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { User, UserDocument } from './user.model';
import { CreateUserDto } from './dtos/create-user.dto';
import { UpdateUserDto } from './dtos/update-user.dto';
import { EntityRepository } from '../generic/base.generic';
import { PaginationInterface } from '../generic/pagination-dto.generic';

@Injectable()
export class UserRepository extends EntityRepository<UserDocument> {
  constructor(@InjectModel(User.name) private userModel: Model<UserDocument>) {
    super(userModel);
  }

  async getUserByArgs(args: object = {}): Promise<User | null> {
    const user = await this.userModel.findOne({
      ...args,
      deleted: false,
    });
    return user || null;
  }
  async updateLastLogin(
    id: Types.ObjectId,
    token: string,
  ): Promise<User | null> {
    const user = await this.userModel.findByIdAndUpdate(
      id,
      { lastLogin: new Date(), activeToken: token },
      { new: false },
    );
    return user || null;
  }
  async createUser(args: CreateUserDto): Promise<User> {
    // check if email exists
    const userExists = await this.getUserByArgs({
      email: args.email,
      deleted: false,
    });
    if (userExists) throw new Error('correo ya existe');
    const user = new this.userModel(args);
    return await user.save();
  }
  async updateUser(args: UpdateUserDto): Promise<User | null> {
    const { name, isRoot, lastName, password, phone, roleId, status } = args;
    // find user
    const user = await this.getUserByArgs({ _id: args.id, deleted: false });
    if (!user) throw new Error('usuario no existe');
    if (name) user.name = name;
    if (typeof isRoot === 'boolean') user.isRoot = isRoot;
    if (lastName) user.lastName = lastName;
    if (password) user.password = password;
    if (phone) user.phone = phone;
    if (roleId) user.roleId = roleId;
    if (typeof status === 'boolean') user.status = status;
    return await this.userModel.findOneAndUpdate(
      { _id: args.id, deleted: false },
      user,
      {
        returnNewDocument: true,
      },
    );
  }
  async getUsers(inputPagination: PaginationInterface) {
    const users = await this.getAllPaginated(inputPagination);
    return users;
  }

  async countUsersByRole(roleId: Types.ObjectId): Promise<number> {
    return await this.userModel.countDocuments({
      roleId,
      status: true,
      deleted: false,
    });
  }
}
