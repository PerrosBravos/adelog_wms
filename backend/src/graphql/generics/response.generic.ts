/* eslint-disable @typescript-eslint/no-unused-vars */
import { ObjectType, Field, Int } from '@nestjs/graphql';
import { Type } from '@nestjs/common';
import { StatusEnum } from 'src/common/enums';

export interface IPaginatedType<T> {
  data: T[];
  totalPages: number;
  totalRecords: number;
  currentPage: number;
  rows: number;
  status: StatusEnum;
  message: string;
}

export function PaginatedQueryResponse<T>(
  classRef: Type<T>,
): Type<IPaginatedType<T>> {
  @ObjectType({ isAbstract: true })
  abstract class PaginatedType implements IPaginatedType<T> {
    @Field((type) => [classRef], { nullable: true })
    data: T[];

    @Field(() => Int)
    totalPages: number;
    @Field(() => Int)
    totalRecords: number;
    @Field(() => Int)
    currentPage: number;
    @Field(() => Int)
    rows: number;
    @Field(() => StatusEnum, { nullable: false })
    status: StatusEnum;
    @Field(() => String)
    message: string;
  }
  return PaginatedType as Type<IPaginatedType<T>>;
}

export interface ISingleType<T> {
  data: T;
  status: StatusEnum;
  message: string;
}

export function SingleQueryResponse<T>(
  classRef: Type<T>,
): Type<ISingleType<T>> {
  @ObjectType({ isAbstract: true })
  abstract class SingleType implements ISingleType<T> {
    @Field((type) => classRef, { nullable: true })
    data: T;
    @Field(() => StatusEnum, { nullable: false })
    status: StatusEnum;
    @Field(() => String)
    message: string;
  }
  return SingleType as Type<ISingleType<T>>;
}

export function MultipleQueryResponse<T>(
  classRef: Type<T>,
): Type<ISingleType<T>> {
  @ObjectType({ isAbstract: true })
  abstract class SingleType implements ISingleType<T> {
    @Field((type) => [classRef], { nullable: true })
    data: T;
    @Field(() => StatusEnum, { nullable: false })
    status: StatusEnum;
    @Field(() => String)
    message: string;
  }
  return SingleType as Type<ISingleType<T>>;
}
