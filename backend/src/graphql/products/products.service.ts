import { Injectable } from '@nestjs/common';
import { VariantRepository } from 'src/database/variant/variant.repository';
import { ProductTypeEnum, StatusEnum } from 'src/common/enums';
import { PaginationInterface } from 'src/database/generic/pagination-dto.generic';
import { Types } from 'mongoose';
import {
  CreateProductInput,
  CreateProductsBatchInput,
  UpdateProductInput,
} from './dto/create-product.input';
import { WarehouseRepository } from 'src/database/warehouse/warehouse.repository';
import { StockRepository } from 'src/database/stock/stock.repository';
import { CreateStockInput } from 'src/database/stock/dtos/create-stock.dto';
import { v4 } from 'uuid';

@Injectable()
export class ProductsService {
  constructor(
    private readonly variantRepository: VariantRepository,
    private readonly warehouseRepository: WarehouseRepository,
    private readonly stockRepository: StockRepository,
  ) { }

  async getProducts(inputPagination: PaginationInterface) {
    try {
      const stocks = await this.variantRepository.getVariants(inputPagination);
      return {
        ...stocks,
        status: StatusEnum.OK,
        message: 'productos encontrados',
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
  async getProductById(id: Types.ObjectId) {
    try {
      const variant = await this.variantRepository.getVariantByArgs({
        _id: id,
      });
      if (!variant) throw new Error('producto no encontrado');
      return {
        data: variant,
        status: StatusEnum.OK,
        message: 'producto encontrado',
      };
    } catch (error) {
      return {
        status: StatusEnum.ERROR,
        message: error.message,
        data: null,
      };
    }
  }
  async createProduct(input: CreateProductInput) {
    try {
      const formattedInput = { ...input, code: input.code.trim().toUpperCase() };
      const existingVariant = await this.variantRepository.getVariantByArgs({
        code: formattedInput.code,
      });
      if (existingVariant) {
        return {
          status: StatusEnum.ERROR,
          message: `El producto ${formattedInput.code} ya existe`,
          data: null,
        };
      }
      const product = await this.variantRepository.upsertVariantBySku({
        ...formattedInput,
        status: true,
        externalProductId: '',
        originalData: '' as any,
        updatedAt: new Date(),
      });
      if (!product) throw new Error('producto no encontrado');
      const warehouses = await this.warehouseRepository.getWarehouses({
        page: 1,
        rows: 100,
      });
      for (const warehouse of warehouses.data) {
        const stock: CreateStockInput = {
          code: v4(),
          sku: formattedInput.code,
          warehouseId: new Types.ObjectId(warehouse.id),
          variantId: new Types.ObjectId(product.upsertedId),
          alertStock: 0,
          externalQuantity: 0,
          externalQuantityAvailable: 0,
          externalQuantityReserved: 0,
          externalQuantityLastUpdated: new Date(),
          qty: 0,
          status: true,
          productType: formattedInput.productType,
          barcodeMandatory: formattedInput.barcodeMandatory,
        };
        await this.stockRepository.createStock(stock);
      }
      const productUpserted = await this.variantRepository.getVariantByArgs({
        _id: product.upsertedId,
      });
      return {
        data: productUpserted,
        status: StatusEnum.OK,
        message: 'producto creado',
      };
    } catch (error) {
      return {
        status: StatusEnum.ERROR,
        message: error.message,
        data: null,
      };
    }
  }
  async createProductsBatch(input: CreateProductsBatchInput) {
    try {
      // trim fields
      input.products = input.products.map((product) => ({
        ...product,
        code: product.code.trim().toUpperCase(),
        productTitle: product.productTitle ? product.productTitle.trim() : null,
        description: product.description ? product.description.trim() : null,
        barcode: product.barcode ? product.barcode.trim() : null,
      }));
      const products: {
        id: Types.ObjectId;
        code: string;
        productType: ProductTypeEnum;
        barcodeMandatory: boolean;
      }[] = [];
      for await (const productInput of input.products) {
        const existingVariant = await this.variantRepository.getVariantByArgs({
          code: productInput.code,
        });
        if (existingVariant) {
          continue;
        }
        const product = await this.variantRepository.upsertVariantBySku({
          ...productInput,
          status: true,
          externalProductId: '',
          originalData: '' as any,
          updatedAt: new Date(),
        });
        if (product && product.upsertedId) {
          products.push({
            id: product.upsertedId,
            code: productInput.code,
            productType: productInput.productType,
            barcodeMandatory: productInput.barcodeMandatory,
          });
        }
      }
      const warehouses = await this.warehouseRepository.getWarehouses({
        page: 1,
        rows: 100,
      });
      for (const warehouse of warehouses.data) {
        for (const input of products) {
          const stock: CreateStockInput = {
            code: v4(),
            sku: input.code,
            warehouseId: new Types.ObjectId(warehouse.id),
            variantId: new Types.ObjectId(input.id),
            alertStock: 0,
            externalQuantity: 0,
            externalQuantityAvailable: 0,
            externalQuantityReserved: 0,
            externalQuantityLastUpdated: new Date(),
            qty: 0,
            status: true,
            productType: input.productType,
            barcodeMandatory: input.barcodeMandatory,
          };
          await this.stockRepository.createStock(stock);
        }
      }
      return {
        data: products.map((p) => p.code),
        status: StatusEnum.OK,
        message: `Productos creados: ${products.length}`,
      };
    } catch (error) {
      return {
        status: StatusEnum.ERROR,
        message: error.message as string,
        data: null,
      };
    }
  }

  async updateProduct(id: Types.ObjectId, input: UpdateProductInput) {
    try {
      // Verificar que el producto existe
      const existingProduct = await this.variantRepository.getVariantByArgs({
        _id: id,
      });

      if (!existingProduct) {
        return {
          status: StatusEnum.ERROR,
          message: 'Producto no encontrado',
          data: null,
        };
      }

      // Actualizar el producto con los campos permitidos
      const updatedProduct = await this.variantRepository.updateVariant(
        id.toString(),
        {
          ...input,
          // Limpiar campos de texto si son strings vacías
          productTitle: input.productTitle?.trim() || input.productTitle,
          description: input.description?.trim() || input.description,
          externalVariantId:
            input.externalVariantId?.trim() || input.externalVariantId,
        },
      );

      if (!updatedProduct) {
        throw new Error('Error al actualizar el producto');
      }

      return {
        data: updatedProduct,
        status: StatusEnum.OK,
        message: 'Producto actualizado correctamente',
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
