import { Injectable } from '@nestjs/common';
import { UserRepository } from 'src/database/user/user.repository';
import { RoleRepository } from 'src/database/role/role.repository';
import { CreateUserDto } from '../../database/user/dtos/create-user.dto';
import { UpdateUserDto } from '../../database/user/dtos/update-user.dto';
import * as bcrypt from 'bcrypt';
import { StatusEnum } from 'src/common/enums';
import { Types } from 'mongoose';
import { JwtService } from '@nestjs/jwt';
import { PaginationInterface } from 'src/database/generic/pagination-dto.generic';
import { CreateRoleDto } from '../../database/role/dtos/create-role.dto';
import { UpdateRoleDto } from 'src/database/role/dtos/update-role.dto';

@Injectable()
export class UsersService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly userRepository: UserRepository,
    private readonly roleRepository: RoleRepository,
  ) { }

  async login(email: string, password: string) {
    try {
      const user = await this.userRepository.getUserByArgs({ email });
      if (!user) {
        throw new Error('Usuario no encontrado');
      }
      const isMatch = await bcrypt.compare(password, user.password);
      //if (!isMatch) {
      //  throw new Error('Contraseña incorrecta');
      //}
      if (!user.status) throw new Error('Usuario inactivo');
      // generar token
      const token = await this.jwtService.signAsync({
        id: user.id,
        name: user.name,
        lastName: user.lastName,
        email: user.email,
      });
      await this.userRepository.updateLastLogin(user.id, token);
      return {
        status: StatusEnum.OK,
        message: 'Usuario logueado correctamente',
        data: token,
      };
    } catch (error) {
      return {
        status: StatusEnum.ERROR,
        message: error.message,
        data: null,
      };
    }
  }

  async currentUser(id?: Types.ObjectId) {
    try {
      if (!id) {
        throw new Error('Usuario no encontrado');
      }
      const user = await this.userRepository.getUserByArgs({ _id: id });
      if (!user) {
        throw new Error('Usuario no encontrado');
      }
      return {
        status: StatusEnum.OK,
        message: 'Usuario encontrado',
        data: user,
      };
    } catch (error) {
      return {
        status: StatusEnum.ERROR,
        message: error.message,
        data: null,
      };
    }
  }
  async getRoleById(id: Types.ObjectId) {
    try {
      const role = await this.roleRepository.getRoleByArgs({ _id: id });
      if (!role) {
        throw new Error('Rol no encontrado');
      }
      return {
        status: StatusEnum.OK,
        message: 'Rol encontrado',
        data: role,
      };
    } catch (error) {
      return {
        status: StatusEnum.ERROR,
        message: error.message,
        data: null,
      } as {
        status: StatusEnum;
        message: string;
        data: null;
      };
    }
  }
  async createUser(newUser: CreateUserDto) {
    try {
      // encrypt password
      const salt = await bcrypt.genSalt(10);
      const hash = await bcrypt.hash(newUser.password, salt);
      newUser.password = hash;
      const userCreated = await this.userRepository.createUser(newUser);
      return {
        status: StatusEnum.OK,
        message: 'Usuario creado correctamente',
        data: userCreated,
      };
    } catch (error) {
      return {
        status: StatusEnum.ERROR,
        message: error.message,
        data: null,
      };
    }
  }

  async updateUser(updateUser: UpdateUserDto) {
    try {
      if (updateUser.roleId) {
        const role = await this.roleRepository.getRoleById(updateUser.roleId);
        if (!role) {
          throw new Error('Rol no encontrado');
        }
      }
      if (updateUser.password) {
        // encrypt password
        const salt = await bcrypt.genSalt(10);
        const hash = await bcrypt.hash(updateUser.password, salt);
        updateUser.password = hash;
      }
      const userUpdated = await this.userRepository.updateUser(updateUser);
      return {
        status: StatusEnum.OK,
        message: 'Usuario actualizado correctamente',
        data: userUpdated,
      };
    } catch (error) {
      return {
        status: StatusEnum.ERROR,
        message: error.message,
        data: null,
      };
    }
  }

  async deleteUser(id: Types.ObjectId) {
    try {
      const user = await this.userRepository.getUserByArgs({ _id: id });
      if (!user) {
        throw new Error('Usuario no encontrado');
      }

      // Soft delete: set status to false instead of removing from database
      const userDeleted = await this.userRepository.updateUser({
        id,
        status: false,
      });

      return {
        status: StatusEnum.OK,
        message: 'Usuario eliminado correctamente',
        data: userDeleted,
      };
    } catch (error) {
      return {
        status: StatusEnum.ERROR,
        message: error.message,
        data: null,
      };
    }
  }
  async getUsers(inputPagination: PaginationInterface) {
    try {
      const users = await this.userRepository.getUsers(inputPagination);
      return {
        ...users,
        status: StatusEnum.OK,
        message: 'Usuarios encontrados',
      };
    } catch (error) {
      return {
        status: StatusEnum.ERROR,
        message: error.message,
        data: null,
        totalRecords: 0,
        totalPages: 0,
        rows: inputPagination.rows,
        currentPage: inputPagination.page,
      };
    }
  }
  async getUserById(id: Types.ObjectId) {
    try {
      const user = await this.userRepository.getUserByArgs({ _id: id });
      if (!user) {
        throw new Error('Usuario no encontrado');
      }
      return {
        data: user,
        status: StatusEnum.OK,
        message: 'Usuario encontrados',
      };
    } catch (error) {
      return {
        status: StatusEnum.ERROR,
        message: error.message as string,
        data: null,
      };
    }
  }
  async getRoles(inputPagination: any) { // Use any or PaginationInput type if imported
    try {
      // Configurar filtro para búsqueda si existe
      const filter = inputPagination.filter
        ? {
          $or: [
            { name: { $regex: inputPagination.filter, $options: 'i' } },
            { description: { $regex: inputPagination.filter, $options: 'i' } },
            { code: { $regex: inputPagination.filter, $options: 'i' } },
          ],
        }
        : {};

      const paginatedResult = await this.roleRepository.getRolesPaginated({
        ...inputPagination,
        filter
      });

      // Add user count for each role
      const rolesWithCount = await Promise.all(
        paginatedResult.data.map(async (role) => {
          const roleAny = role as any;
          const usersCount = await this.userRepository.countUsersByRole(role.id || roleAny._id);
          return {
            ...role.toObject(),
            id: role.id || roleAny._id,
            usersCount,
          };
        }),
      );

      return {
        ...paginatedResult,
        data: rolesWithCount,
        status: StatusEnum.OK,
        message: 'Roles encontrados',
      };
    } catch (error) {
      console.error('Error in getRoles:', error);
      return {
        status: StatusEnum.ERROR,
        message: error.message,
        data: [],
        totalRecords: 0,
        totalPages: 0,
        rows: inputPagination.rows,
        currentPage: inputPagination.page,
      };
    }
  }
  async createRole(newRoleInput: CreateRoleDto) {
    try {
      const newRole = await this.roleRepository.createRole(newRoleInput);
      return {
        status: StatusEnum.OK,
        message: 'Rol creado correctamente',
        data: newRole,
      };
    } catch (error) {
      return {
        status: StatusEnum.ERROR,
        message: error.message,
        data: null,
      };
    }
  }
  async updateRole(updateRoleInput: UpdateRoleDto) {
    try {
      const newRole = await this.roleRepository.updateRole(updateRoleInput);
      return {
        status: StatusEnum.OK,
        message: 'Rol actualizado correctamente',
        data: newRole,
      };
    } catch (error) {
      return {
        status: StatusEnum.ERROR,
        message: error.message,
        data: null,
      };
    }
  }
}
