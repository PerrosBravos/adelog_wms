import { TIconNames } from '@/components/molecules/IconSelector'
import { PagesEnum } from '@/graphql/graphql-types'

type MenuRoute = {
  level: number
  name: string
  icon?: TIconNames | null
  url?: string | null
  page?: PagesEnum | null
  subRoutes?: MenuRoute[]
}

type Route = {
  url: string
  page: PagesEnum
}
export const LOGIN_ROUTE: Route = {
  url: '/login',
  page: PagesEnum.GENERAL
}
export const DASHBOARD_ROUTE: Route = {
  url: '/',
  page: PagesEnum.GENERAL
}
export const USER_ROUTE: Route = {
  url: '/users',
  page: PagesEnum.USER
}
export const ROLES_ROUTE: Route = {
  url: '/roles',
  page: PagesEnum.CONFIGURATION
}
export const PRODUCTS_ROUTE: Route = {
  url: '/products',
  page: PagesEnum.PRODUCT
}
export const WAREHOUSES_ROUTE: Route = {
  url: '/warehouses',
  page: PagesEnum.STOCK
}
export const OUT_INVOICES_ROUTE: Route = {
  url: '/out-invoices',
  page: PagesEnum.STOCK
}
// export const IN_INVOICES_ROUTE: Route = {
//   url: '/in-invoices',
//   page: PagesEnum.STOCK
// }
export const STOCK_RECEPTIONS_ROUTE: Route = {
  url: '/stocks-receptions',
  page: PagesEnum.STOCK
}
export const STOCK_MOVEMENTS_ROUTE: Route = {
  url: '/stocks-movements',
  page: PagesEnum.STOCK
}
export const ERP_OUT_ORDERS_ROUTE: Route = {
  url: '/erp-out-orders',
  page: PagesEnum.STOCK
}
export const ERP_IN_PURCHASE_ORDERS_ROUTE: Route = {
  url: '/erp-in-purchase-orders',
  page: PagesEnum.STOCK
}
export const STOCK_MOVEMENTS_MENU_ROUTE: MenuRoute = {
  level: 0,
  name: 'Movimientos de stock',
  icon: 'arrow-path',
  subRoutes: [],
  ...STOCK_MOVEMENTS_ROUTE
}
export const ERP_OUT_ORDERS_MENU_ROUTE: MenuRoute = {
  level: 0,
  name: 'Kame ERP',
  icon: 'erp',
  subRoutes: [
    {
      level: 1,
      name: 'Ventas',
      icon: 'sale',
      url: '/erp-out-orders',
      page: PagesEnum.STOCK
    },
    {
      level: 1,
      name: 'Compras',
      icon: 'in-invoices',
      url: '/erp-in-purchase-orders',
      page: PagesEnum.STOCK
    }
  ],
  ...ERP_OUT_ORDERS_ROUTE
}
export const ROLE_MENU_ROUTE: MenuRoute = {
  level: 0,
  name: 'Roles',
  icon: 'role',
  subRoutes: [],
  ...ROLES_ROUTE
}
export const USER_MENU_ROUTE: MenuRoute = {
  level: 0,
  name: 'Usuarios',
  icon: 'user',
  subRoutes: [],
  ...USER_ROUTE
}
export const PRODUCT_MENU_ROUTE: MenuRoute = {
  level: 0,
  name: 'Productos',
  icon: 'product',
  subRoutes: [],
  ...PRODUCTS_ROUTE
}
export const WAREHOUSES_MENU_ROUTE: MenuRoute = {
  level: 0,
  name: 'Almacenes',
  icon: 'warehouse',
  subRoutes: [],
  ...WAREHOUSES_ROUTE
}
export const OUT_INVOICES_MENU_ROUTE: MenuRoute = {
  level: 0,
  name: 'Stock saliente',
  icon: 'out-invoices',
  subRoutes: [],
  ...OUT_INVOICES_ROUTE
}
// export const IN_INVOICES_MENU_ROUTE: MenuRoute = {
//   level: 0,
//   name: 'Facturas entrantes',
//   icon: 'in-invoices',
//   subRoutes: [],
//   ...IN_INVOICES_ROUTE
// }
export const STOCKS_RECEPTION_MENU_ROUTE: MenuRoute = {
  level: 0,
  name: 'Stock entrante',
  icon: 'in-invoices',
  subRoutes: [],
  ...STOCK_RECEPTIONS_ROUTE
}
export const MENU_ROUTES: MenuRoute[] = [
  USER_MENU_ROUTE,
  ROLE_MENU_ROUTE,
  PRODUCT_MENU_ROUTE,
  WAREHOUSES_MENU_ROUTE,
  OUT_INVOICES_MENU_ROUTE,
  STOCKS_RECEPTION_MENU_ROUTE,
  STOCK_MOVEMENTS_MENU_ROUTE,
  // ERP_OUT_ORDERS_MENU_ROUTE
  // IN_INVOICES_MENU_ROUTE
]
