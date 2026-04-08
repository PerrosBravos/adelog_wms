import { PagesEnum } from '../enums';

export const pages = [
  {
    page: PagesEnum.USER,
    url: '/users',
    name: 'Página de usuarios',
  },
  {
    page: PagesEnum.CONFIGURATION,
    url: '/roles',
    name: 'Página de roles',
  },
  {
    page: PagesEnum.STOCK,
    url: '/warehouses',
    name: 'Página de almacenes',
  },
  {
    page: PagesEnum.STOCK,
    url: '/out-invoices',
    name: 'Página de facturas de salida',
  },
  {
    page: PagesEnum.STOCK,
    url: '/in-invoices',
    name: 'Página de facturas de entrada',
  },
  {
    page: PagesEnum.STOCK,
    url: '/erp-out-orders',
    name: 'Página de pedidos de salida de Kame ERP',
  },
  {
    page: PagesEnum.STOCK,
    url: '/erp-in-purchase-orders',
    name: 'Página de pedidos de compra de Kame ERP',
  }
];

export const ERP_SERVICE = Symbol('ERP_SERVICE');
