import { Resolver, Query, Args, ID, Mutation } from '@nestjs/graphql';
import { ProductsService } from './products.service';
import {
  ProductsResponse,
  ProductResponse,
  ProductsBatchResponse,
} from './entities/products.entity';
import { PaginationInput } from '../inputs/pagination.input';
import { UseGuards } from '@nestjs/common';
import {
  GuardPermissionRequested,
  RequireAuthGuard,
} from 'src/auth/auth-guard';
import { PermissionEnum, ModuleEnum } from 'src/common/enums';
import { Types } from 'mongoose';
import {
  CreateProductInput,
  CreateProductsBatchInput,
  UpdateProductInput,
} from './dto/create-product.input';
@Resolver()
export class ProductsResolver {
  constructor(private readonly productsService: ProductsService) {}

  @GuardPermissionRequested(PermissionEnum.R, ModuleEnum.PRODUCT)
  @UseGuards(RequireAuthGuard)
  @Query(() => ProductsResponse, {
    name: 'getProducts',
    description: 'Get Products',
  })
  getProducts(@Args('paginationInput') paginationInput: PaginationInput) {
    return this.productsService.getProducts({
      ...paginationInput,
      filter: paginationInput.filter
        ? {
            $or: [
              { code: { $regex: paginationInput.filter, $options: 'i' } },
              {
                description: { $regex: paginationInput.filter, $options: 'i' },
              },
              { barcode: { $regex: paginationInput.filter, $options: 'i' } },
              { category: { $regex: paginationInput.filter, $options: 'i' } },
            ],
          }
        : {},
    });
  }
  @GuardPermissionRequested(PermissionEnum.R, ModuleEnum.PRODUCT)
  @UseGuards(RequireAuthGuard)
  @Query(() => ProductResponse, {
    name: 'getProductById',
    description: 'Get Product by id',
  })
  getProductById(@Args('id', { type: () => ID! }) id: Types.ObjectId) {
    return this.productsService.getProductById(id);
  }
  @GuardPermissionRequested(PermissionEnum.R, ModuleEnum.PRODUCT)
  @UseGuards(RequireAuthGuard)
  @Mutation(() => ProductResponse, {
    name: 'createProduct',
    description: 'create product',
  })
  createProduct(
    @Args('createProductInput') createProductInput: CreateProductInput,
  ) {
    return this.productsService.createProduct({
      ...createProductInput,
      code: createProductInput.code.trim().toLowerCase(),
      productTitle: createProductInput.productTitle.trim().toLowerCase(),
    });
  }
  @GuardPermissionRequested(PermissionEnum.R, ModuleEnum.PRODUCT)
  @UseGuards(RequireAuthGuard)
  @Mutation(() => ProductsBatchResponse, {
    name: 'createProductsBatch',
    description: 'create product batch',
  })
  createProductsBatch(
    @Args('createProductsBatchInput')
    createProductsBatchInput: CreateProductsBatchInput,
  ) {
    return this.productsService.createProductsBatch({
      ...createProductsBatchInput,
      products: createProductsBatchInput.products.map((product) => ({
        ...product,
        code: product.code.trim().toLowerCase(),
        productTitle: product.productTitle.trim().toLowerCase(),
      })),
    });
  }

  @GuardPermissionRequested(PermissionEnum.RW, ModuleEnum.PRODUCT) // RW = Read/Write
  @UseGuards(RequireAuthGuard)
  @Mutation(() => ProductResponse, {
    name: 'updateProduct',
    description:
      'Update product (only externalVariantId, dimensions, description and title)',
  })
  updateProduct(
    @Args('id', { type: () => ID! }) id: Types.ObjectId,
    @Args('updateProductInput') updateProductInput: UpdateProductInput,
  ) {
    return this.productsService.updateProduct(id, {
      ...updateProductInput,
      // Limpiar campos de texto si son strings vacías
      productTitle:
        updateProductInput.productTitle?.trim().toLowerCase() ||
        updateProductInput.productTitle,
      description:
        updateProductInput.description?.trim() ||
        updateProductInput.description,
      externalVariantId:
        updateProductInput.externalVariantId?.trim() ||
        updateProductInput.externalVariantId,
    });
  }
}
