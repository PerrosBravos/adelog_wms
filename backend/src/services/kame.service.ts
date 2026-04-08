import { HttpService } from '@nestjs/axios';
import { ErpService } from './erp.service';
import { ConfigService } from '@nestjs/config';
import { Injectable, ServiceUnavailableException } from '@nestjs/common';
import { formatDateToYYYYMMDD } from 'src/helpers/date.helper';
import { KamePurchase, KameSale, KameSalesReportItem } from './types/kame.type';
import { ErpPurchase, ErpPurchaseDetail, ErpSale, ErpSaleDetail } from './types/erp.type';

@Injectable()
export class KameService implements ErpService {
  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
  ) {
    console.log('called from', KameService.name);
  }

  private extractCodeFromArticulo(articulo: string): string {
    if (!articulo || typeof articulo !== 'string') {
      return '';
    }

    const partes = articulo.split(' - ');
    return partes[0] || '';
  }
  async getSales(initDate: Date, endDate: Date) {
    const accessToken = await this.getAccessToken();
    try {
      // get all pages
      const { items } = await this.getSalesReportPageLoop(
        initDate,
        endDate,
        1,
        accessToken,
      );
      const filteredItems = items.filter(
        (item) => item.EsInventariable === 'S',
      );
      const sales: ErpSale[] = [];
      const repeatedItems: { id: number; docType: string }[] = [];
      for (const item of filteredItems) {
        if (
          !repeatedItems.find(
            (repeatedItem) =>
              repeatedItem.id === Math.floor(item.Folio) &&
              repeatedItem.docType === item.NombreDocumento,
          )
        ) {
          repeatedItems.push({
            id: Math.floor(item.Folio),
            docType: item.NombreDocumento,
          });
          const sale = await this.getSale(
            String(Math.floor(item.Folio)),
            item.NombreDocumento,
          );
          if (!sale) continue;
          sales.push(sale);
        }
      }
      return sales;
    } catch (error) {
      console.log(
        '🚀 ~ kame.service.ts:26 ~ KameService ~ getSales ~ error:',
        error,
      );
      return [];
    }
  }
  async getSale(idSale: string, type: string) {
    try {
      const accessToken = await this.getAccessToken();
      const { data } = await this.httpService.axiosRef<KameSale>(
        `${this.configService.get('KAME_URL')}/api/Documento/getVenta/${type}/${idSale}`,
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
            'Content-Type': 'application/json',
          },
        },
      );
      if (data && data['Estado'] === 'Error') {
        console.log(
          '🚀 ~ kame.service.ts:82 ~ KameService ~ getSale ~ dadta:',
          data,
        );
        return null;
      }
      return new ErpSale(
        Math.floor(data.IdVenta),
        type,
        data.Rut,
        Math.floor(data.Folio),
        data.RznSocial,
        data.Fecha,
        data.Detalle.map(
          (item) =>
            new ErpSaleDetail(
              this.extractCodeFromArticulo(item.Articulo || ''),
              item.Descripcion,
              item.Cantidad,
              item.PrecioUnitario,
              item.Descuento,
              item.Total,
            ),
        ),
        JSON.stringify(data),
        data.Bodega,
      );
    } catch (error) {
      console.log(
        '🚀 ~ kame.service.ts:89 ~ KameService ~ getSale ~ error:',
        error,
      );
      return null;
    }
  }
  private async getSalesReportPageLoop(
    initDate: Date,
    endDate: Date,
    page: number,
    accessToken: string,
  ): Promise<{
    items: KameSalesReportItem[];
    page: number;
    per_page: number;
  }> {
    console.log(formatDateToYYYYMMDD(initDate), formatDateToYYYYMMDD(endDate));
    const { data } = await this.httpService.axiosRef<{
      items: KameSalesReportItem[];
      page: number;
      per_page: number;
    }>(`${this.configService.get('KAME_URL')}/api/Documento/getInformeVentas`, {
      params: {
        page,
        per_page: 500,
        fechaDesde: formatDateToYYYYMMDD(initDate),
        fechaHasta: formatDateToYYYYMMDD(endDate),
      },
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
    });
    if (data.items.length === data.per_page) {
      const nextPage = data.page + 1;
      const nextPageData = await this.getSalesReportPageLoop(
        initDate,
        endDate,
        nextPage,
        accessToken,
      );
      return {
        items: [...data.items, ...nextPageData.items],
        page: nextPage,
        per_page: data.per_page,
      };
    }
    return data;
  }
  private async getAccessToken(): Promise<string> {
    try {
      const { data } = await this.httpService.axiosRef.post<{
        access_token: string;
      }>(`${this.configService.get('KAME_URL')}/oauth/token`, {
        client_id: this.configService.get('KAME_CLIENT_ID'),
        client_secret: this.configService.get('KAME_CLIENT_SECRET'),
        grant_type: 'client_credentials',
        audience: this.configService.get('KAME_AUDIENCE'),
      });
      return data.access_token;
    } catch (error) {
      console.log(
        '🚀 ~ kame.service.ts:34 ~ KameService ~ getAccessToken ~ error:',
        error,
      );
      throw new ServiceUnavailableException('Error al obtener el access token');
    }
  }
  async getPurchase(idPurchase: string) {
    try {
      const accessToken = await this.getAccessToken();
      const { data } = await this.httpService.axiosRef<KamePurchase>(
        `${this.configService.get('KAME_URL')}/api/Documento/getOrdenCompra/${idPurchase}`,
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
            'Content-Type': 'application/json',
          },
        },
      );
      if (data && data['Estado'] === 'Error') {
        console.log(
          '🚀 ~ kame.service.ts:82 ~ KameService ~ getPurchase ~ dadta:',
          data,
        );
        return null;
      }
      return new ErpPurchase(
        Math.floor(data.IdOrdenCompra),
        data.TipoDocumento,
        data.Rut,
        Math.floor(data.Folio),
        data.RznSocial,
        data.Fecha,
        data.Detalle.map(
          (item) =>
            new ErpPurchaseDetail(
              this.extractCodeFromArticulo(item.Articulo || ''),
              item.Descripcion,
              item.Cantidad,
              item.PrecioUnitario,
              item.Descuento,
              item.Total,
            ),
        ),
        JSON.stringify(data),
      );
    } catch (error) {
      console.log(
        '🚀 ~ kame.service.ts:89 ~ KameService ~ getSale ~ error:',
        error,
      );
      return null;
    }
  }
}
