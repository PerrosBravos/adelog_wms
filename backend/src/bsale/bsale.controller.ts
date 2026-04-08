import {
  Controller,
  Get,
  Query,
  Post,
  Body,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { WebhookDto } from './dtos/webhook.dto';
import { BsaleService } from './bsale.service';
import { StatusEnum } from 'src/common/enums';
@Controller('api/bsale')
export class BsaleController {
  constructor(private readonly bsaleService: BsaleService) {}
  @Post()
  async getHook(@Body() body: WebhookDto) {
    console.log(
      '🚀 ~ file: bsale.controller.ts:7 ~ BsaleController ~ getHook ~ body:',
      body,
    );
    switch (body.topic) {
      case 'document':
        const res = await this.bsaleService.processDocument(body);
        if (res.status === StatusEnum.ERROR) {
          throw new HttpException(
            {
              status: HttpStatus.NOT_FOUND,
              error: res.message,
            },
            HttpStatus.NOT_FOUND,
          );
        }
        return {
          status: 200,
          message: 'documents',
        };
      default:
        break;
    }
  }

  @Get('documents')
  async findAllDocuments(
    @Query('initdate') initdate: string,
    @Query('datefinal') dateFinal: string,
  ) {
    const dateInit = initdate
      ? new Date(initdate)
      : new Date(new Date().setMonth(new Date().getMonth() - 1));
    const dateFin = dateFinal ? new Date(dateFinal) : new Date();
    // check if dateInit is less than dateFin
    if (dateInit.getTime() > dateFin.getTime()) {
      throw new HttpException(
        {
          status: HttpStatus.BAD_REQUEST,
          error: 'initdate es mayor que datefinal',
        },
        HttpStatus.BAD_REQUEST,
      );
    }
    const dataBsale = await this.bsaleService.getBsaleInvoices(
      dateInit,
      dateFin,
    );
    return {
      status: 200,
      message: 'documents',
      data: dataBsale.data,
      count: dataBsale.count,
    };
  }
  @Get('documents-bsale')
  async saveDocumentsBsale(
    @Query('initdate') initdate: string,
    @Query('datefinal') dateFinal: string,
  ) {
    const dateInit = initdate
      ? new Date(initdate)
      : new Date(new Date().setMonth(new Date().getMonth() - 1));
    const dateFin = dateFinal ? new Date(dateFinal) : new Date();
    // check if dateInit is less than dateFin
    if (dateInit.getTime() > dateFin.getTime()) {
      throw new HttpException(
        {
          status: HttpStatus.BAD_REQUEST,
          error: 'initdate es mayor que datefinal',
        },
        HttpStatus.BAD_REQUEST,
      );
    }
    const dataBsale = await this.bsaleService.getBsaleDocuments(
      dateInit,
      dateFin,
    );
    if (dataBsale.error) {
      throw new HttpException(
        {
          status: HttpStatus.BAD_REQUEST,
          error: dataBsale.error,
        },
        HttpStatus.BAD_REQUEST,
      );
    }
    return {
      status: 200,
      message: 'documents',
      data: dataBsale,
    };
  }
  // @Put(':id')
  // update(@Param('id') id: string, @Body() updateCatDto: UpdateCatDto) {
  //   return `This action updates a #${id} cat`;
  // }

  // @Delete(':id')
  // remove(@Param('id') id: string) {
  //   return `This action removes a #${id} cat`;
  // }
}
