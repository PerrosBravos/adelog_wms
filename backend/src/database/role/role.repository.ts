import { Model, Types } from 'mongoose';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Role, RoleDocument } from './role.model';
import { CreateRoleDto } from './dtos/create-role.dto';
import { UpdateRoleDto } from './dtos/update-role.dto';
import { EntityRepository } from '../generic/base.generic';
import { PaginationInterface } from '../generic/pagination-dto.generic';

@Injectable()
export class RoleRepository extends EntityRepository<RoleDocument> {
  constructor(@InjectModel(Role.name) private roleModel: Model<RoleDocument>) {
    super(roleModel);
  }

  async getRoleByArgs(args: object = {}): Promise<Role | null> {
    const role = await this.findOne({
      ...args,
      deleted: false,
    });
    return role || null;
  }
  async getRoleById(id: Types.ObjectId): Promise<Role | null> {
    const role = await this.roleModel.findById(id);
    return role || null;
  }
  async getRolesPaginated(inputPagination: PaginationInterface) {
    return this.getAllPaginated(inputPagination);
  }

  async getRolesByArgs(args: object = {}): Promise<Role[]> {
    const roles = await this.find({
      ...args,
      deleted: false,
    });
    return roles || [];
  }
  async createRole(newRoleInput: CreateRoleDto): Promise<Role> {
    const code = newRoleInput.name.trim().toLowerCase().replace(/\s/g, '-');
    // check if role already exists
    const roleExists = await this.getRolesByArgs({
      code,
      deleted: false,
    });
    if (roleExists.length > 0) {
      throw new Error('Rol ya existe');
    }
    const role = new this.roleModel({
      ...newRoleInput,
      code,
    });
    const newRole = await role.save();
    return newRole;
  }
  async updateRole(updateRoleInput: UpdateRoleDto): Promise<Role> {
    // find role to update
    const role = await this.getRoleById(updateRoleInput.id);
    if (!role) throw new Error('Rol no existe');
    if (role.deleted) throw new Error('Rol no existe');
    const { description, modules, name, pages, status, id } = updateRoleInput;
    if (name) {
      // check if name is already taken
      const code = name.trim().toLowerCase().replace(/\s/g, '-');
      const roleExists = await this.getRolesByArgs({
        code,
        deleted: false,
      });
      if (
        roleExists.length === 1 &&
        roleExists[0].id.toString() !== id.toString()
      )
        throw new Error('Rol con ese nombre ya existe');
      if (roleExists.length > 1)
        throw new Error('Rol con ese nombre ya existe');

      role.code = code;
      role.name = name;
    }
    if (description) role.description = description;
    if (typeof status === 'boolean') role.status = status;
    if (Array.isArray(modules)) role.modules = modules;
    if (Array.isArray(pages)) role.pages = pages;
    return await this.roleModel.findOneAndUpdate(
      { _id: id, deleted: false },
      {
        ...role,
        updatedAt: new Date(),
      },
      {
        returnNewDocument: true,
      },
    );
  }
}
