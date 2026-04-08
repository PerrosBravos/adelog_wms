import {
  BadRequestException,
  Controller,
  Get,
  Post,
  UploadedFile,
  UseInterceptors,
  Headers,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import * as multer from 'multer';
import { SeedRepository } from './database/_seed/seed.service';
import { parse } from 'csv-parse/sync';

const securityHeader =
  'daslnfiubu3b92b93201bfbfjibzcxzEri2dasbib29e1b9b21rf1bf';
@Controller('api')
export class AppController {
  constructor(private readonly seedRepository: SeedRepository) {}

  @Get('health')
  async ping() {
    return 'pong';
  }
  @Post('init-stock')
  @UseInterceptors(
    FileInterceptor('file', {
      storage: multer.memoryStorage(),
      fileFilter: (req, file, cb) => {
        if (
          file.mimetype === 'text/csv' ||
          file.originalname.endsWith('.csv')
        ) {
          cb(null, true);
        } else {
          cb(new BadRequestException('Solo se permiten archivos CSV'), false);
        }
      },
      limits: {
        fileSize: 1024 * 1024 * 5, // 5MB
      },
    }),
  )
  async uploadFile(
    @UploadedFile() file: Express.Multer.File,
    @Headers('x-header-security') securityHeaderValue: string,
  ) {
    if (securityHeaderValue !== securityHeader) {
      throw new BadRequestException('No autorizado');
    }
    if (!file) {
      throw new BadRequestException('No se proporcionó archivo CSV');
    }
    try {
      const records = parse(file.buffer, {
        columns: true,
        skip_empty_lines: true,
        trim: true,
      });

      // Validar y transformar los registros
      const validatedData = this.validateAndTransformRecords(records);
      const formatInput =
        await this.seedRepository.mapWarehouses(validatedData);
      console.log(
        '🚀 ~ app.controller.ts:54 ~ AppController ~ formatInput:',
        formatInput,
      );
      await this.seedRepository.seedForIngestStock(formatInput);
      return {
        message: 'Archivo CSV procesado correctamente',
        data: validatedData,
        totalRecords: validatedData.length,
      };
    } catch (error) {
      throw new BadRequestException(
        `Error al procesar el archivo CSV: ${error.message}`,
      );
    }
  }
  @Get('reset')
  async resetDB(@Headers('x-header-security') securityHeaderValue: string) {
    if (securityHeaderValue !== securityHeader) {
      throw new BadRequestException('No autorizado');
    }
    try {
      await this.seedRepository.deleteAll();
      return { message: 'Base de datos reiniciada correctamente' };
    } catch (error) {
      throw new BadRequestException(
        `Error al reiniciar la base de datos: ${error.message}`,
      );
    }
  }
  private validateAndTransformRecords(records: any[]) {
    return records.map((record, index) => {
      // Validar que existan los campos requeridos
      if (!record.sku || !record.almacen || !record.qty) {
        throw new BadRequestException(
          `Fila ${index + 1}: Todos los campos (sku, almacen, qty) son requeridos`,
        );
      }

      // Validar que qty sea un número
      const qty = Number(record.qty);
      if (isNaN(qty)) {
        throw new BadRequestException(
          `Fila ${index + 1}: qty debe ser un número válido`,
        );
      }

      // Validar que sku no esté vacío
      if (record.sku.trim() === '') {
        throw new BadRequestException(
          `Fila ${index + 1}: sku no puede estar vacío`,
        );
      }

      // Validar que almacen no esté vacío
      if (record.almacen.trim() === '') {
        throw new BadRequestException(
          `Fila ${index + 1}: almacen no puede estar vacío`,
        );
      }

      // Retornar objeto validado y transformado
      return {
        sku: record.sku.trim() as string,
        almacen: record.almacen.trim() as string,
        qty: qty,
      };
    });
  }
}
