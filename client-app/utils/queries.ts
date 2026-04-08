import { gql } from '@apollo/client'

export const LOGIN = gql`
  query Login ($email: String!, $password: String!) {
    login (email: $email, password: $password) {
      status
      message    
      data
    }
  }
`
export const CURRENT_USER = gql`
  query GetCurrentUser {
    currentUser {
      status
      message
      data {
        status
        createdAt
        updatedAt
        id
        name
        lastName
        email
        phone
        lastLogin
        isRoot
        roleId
        roleInfo {
          name
          code
          pages {
            url
            page
          }          
          modules {
            module
            permission
          }
          description
        }
      }
    }
  }
`
export const GET_USERS = gql`
  query GetUsers($paginationInput: PaginationInput!) {
    getUsers(paginationInput: $paginationInput) {
      data {
        status
        createdAt
        updatedAt
        id
        name
        lastName
        email
        phone
        lastLogin
        isRoot
        roleId
        roleInfo {
          status
          createdAt
          updatedAt
          id
          name
          code
          pages {
            url
            page
          }
          modules {
            module
            permission
          }
          description
        }
      }
      totalPages
      totalRecords
      currentPage
      rows
      status
      message
    }
  }
`
export const GET_ROLES = gql`
  query getRoles ($paginationInput: PaginationInput!) {
    getRoles(paginationInput: $paginationInput) {
      status
      message
      data {
        status
        createdAt
        updatedAt
        name
        id
        code
        usersCount
        pages {
          url
          page
        }
        modules {
          module
          permission
        }
        description
      }
      totalPages
      totalRecords
      currentPage
      rows
    }
  }
`
export const GET_ROLE_BY_ID = gql`
  query GetRoleById($id: ID!) {
    getRoleById(id: $id) {
      status
      message
      data {
        status
        createdAt
        updatedAt
        id
        name
        code
        usersCount
        pages {
          url
          page
        }
        modules {
          module
          permission
        }
        description
      }
    }
  }
`
export const GET_PAGES = gql`
  query GetPages {
    getPages {
      page
      url
      name
    }
  }
`
export const GET_USER_BY_ID = gql`
  query GetUserById($id: ID!) {
    getUserById(id: $id) {
      status
      message
      data {
        status
        createdAt
        updatedAt
        id
        name
        lastName
        email
        phone
        lastLogin
        isRoot
        roleId
        roleInfo {
          status
          createdAt
          updatedAt
          id
          name
          code
          pages {
            url
            page
          }
          modules {
            module
            permission
          }
          description
        }
      }
    }
  }
`
export const GET_PRODUCTS = gql`
  query GetProducts($paginationInput: PaginationInput!) {
    getProducts(paginationInput: $paginationInput) {
      data {
        status
        createdAt
        updatedAt
        id
        category
        externalVariantId
        externalProductId
        productTitle
        description
        code
        productType
        barcodeMandatory
        height
        length
        width
        weight
        defaultBatchHeight
        defaultBatchLength
        defaultBatchWidth
        defaultBatchWeight
      }
      totalPages
      totalRecords
      currentPage
      rows
      status
      message
    }
  }
`
export const GET_WAREHOUSES = gql`
  query GetWarehouses($paginationInput: PaginationInput!) {
    getWarehouses(paginationInput: $paginationInput) {
      data {
        status
        createdAt
        updatedAt
        id
        name
        code
        officeId
        warehouseType
        productCount
      }
      totalPages
      totalRecords
      currentPage
      rows
      status
      message
    }
  }
`
export const GET_WAREHOUSE_BY_ID = gql`
  query GetWarehouseById($id: ID!) {
    getWarehouseById(id: $id) {
      data {
        status
        createdAt
        updatedAt
        id
        name
        code
        officeId
        warehouseType
        productCount
      }
      status
      message
    }
  }
`
export const GET_STOCKS = gql`
  query GetStocks($getStockInput: GetStocksInput!) {
    getStocks(getStockInput: $getStockInput) {
      data {
        status
        createdAt
        updatedAt
        id
        code
        alertStock
        qty
        warehouseId
        variantId
        externalQuantityReserved
        externalQuantityAvailable
        externalQuantityLastUpdated
        sku
        stockBarCodes
        batches {
          id
          batchBarcode
          stockQty
          stockBarCodes
          height
          length
          width
          weight
          createdAt
        }
        productType
        barcodeMandatory
        productInfo {
          productTitle
          height
          length
          width
          weight
          defaultBatchHeight
          defaultBatchLength
          defaultBatchWidth
          defaultBatchWeight
        }
      }
      totalPages
      totalRecords
      currentPage
      rows
      status
      message
    }
  }
`
export const GET_INVOCES = gql`
  query GetOutInvoices($getOutInvoicesInput: PaginationInput!) {
    getOutInvoices(getOutInvoicesInput: $getOutInvoicesInput) {
      data {
        externalId
        status
        createdAt
        updatedAt
        id
        note
        isReadyToDiscountProcess
        isProcessStarted
        isStockDiscounted
        stockDiscountedDate
        items {
          stockId
          sku
          stockQty
          isReadyToDiscountProcess
          stockBarcodes
          batchId
          height
          length
          width
          weight
          productType
          barcodeMandatory
          movementType
        }
        warehouseId
        warehouse {
          name
        }
      }
      totalPages
      totalRecords
      currentPage
      rows
      status
      message
    }
  }
`
export const GET_INVOICE_BY_ID = gql`
  query GetOutInvoiceById($id: ID!) {
    getOutInvoiceById(id: $id) {
      data {
        status
        externalId
        createdAt
        updatedAt
        id
        isReadyToDiscountProcess
        isProcessStarted
        isStockDiscounted
        stockDiscountedDate
        items {
          id
          stockId
          sku
          stockQty
          isReadyToDiscountProcess
          stockBarcodes
          batchId
          height
          length
          width
          weight
          productType
          movementType
          barcodeMandatory
        }
        note
        warehouseId
        warehouse {
          name
        }
      }
      status
      message
    }
  }
`
export const GET_STOCK_BY_ID = gql`
  query GetStockById($getStockByIdId: ID!) {
    getStockById(id: $getStockByIdId) {
      data {
        status
        createdAt
        updatedAt
        id
        alertStock
        code
        qty
        warehouseId
        variantId
        externalQuantityReserved
        externalQuantityAvailable
        externalQuantityLastUpdated
        stockBarCodes
        sku
        batches {
          id
          batchBarcode
          stockQty
          stockBarCodes
          height
          length
          width
          weight
          createdAt
        }
        productType
        barcodeMandatory
        productInfo {
          productTitle
        }
      }
      status
      message
    }
  }
`
export const GET_STOCK_BY_BARCODE = gql`
  query GetStocksByBarcode($barcode: String!, $warehouseId: ID) {
    getStocksByBarcode(barcode: $barcode, warehouseId: $warehouseId) {
      data {
        status
        createdAt
        updatedAt
        id
        alertStock
        code
        qty
        warehouseId
        variantId
        externalQuantityReserved
        externalQuantityAvailable
        externalQuantityLastUpdated
        stockBarCodes
        sku
        batches {
          id
          batchBarcode
          stockQty
          stockBarCodes
          height
          length
          width
          weight
          createdAt
        }
        productType
        barcodeMandatory
      }
      status
      message
    }
  }
`
export const GET_STOCK_HISTORY = gql`
  query GetStocksHistory($getStocksHistoryInput: GetStocksHistoryInput!) {
    getStocksHistory(getStocksHistoryInput: $getStocksHistoryInput) {
      data {
        status
        createdAt
        updatedAt
        id
        qtyMovment
        action
        qtyBefore
        qtyAfter
        barCodes
        barCodesBefore
        barCodesAfter
        invoiceId
        productType
        warehouseOriginId
        batchsBefore
        batchsAfter
      }
      totalPages
      totalRecords
      currentPage
      rows
      status
      message
    }
  }
`
export const GET_STOCK_HISTORY_BY_ID = gql`
  query GetStockHistoryById($stockId: ID!) {
    getStockHistoryById(id: $stockId) {
      data {
        status
        createdAt
        updatedAt
        id
        qtyMovment
        action
        qtyBefore
        qtyAfter
        barCodes
        barCodesBefore
        barCodesAfter
        invoiceId
        productType
        warehouseOriginId
        batchsBefore
        batchsAfter
      }
      status
      message
    }
  }
`
export const GET_STOCK_MOVEMENTS = gql`
  query GetStockMovements($getStockMovementsInput: PaginationInput!) {
    getStockMovements(getStockMovementsInput: $getStockMovementsInput) {
      data {
        status
        createdAt
        updatedAt
        id
        isReadyToMoveStockProcess
        isProcessStarted
        isStockMoved
        stockMovementDate
        items {
          stockId
          sku
          stockQty
          isReadyToMoveStockProcess
          stockBarcodes
          batchIdOrigin
          batchIdDestination
          movementOperation
        }
        note
        warehouseOriginId
        warehouseDestinationId
        warehouseOrigin {
          name
        }
        warehouseDestination {
          name
        }
      }
      totalPages
      totalRecords
      currentPage
      rows
      status
      message
    }
  }
`
// export const GET_IN_INVOICES = gql`
//   query GetInInvoices($getOutInvoicesInput: GetInInvoicesInput!) {
//     getInInvoices(getOutInvoicesInput: $getOutInvoicesInput) {
//       data {
//         status
//         createdAt
//         updatedAt
//         id
//         idBsale
//         isReadyToAddToStockProcess
//         isProcessStarted
//         isStockAdded
//         stockAddedDate
//         items {
//           stockId
//           sku
//           qty
//           isReadyToAddedProcess
//           barCodes
//         }
//         invoiceNumber
//         invoiceDocumentType
//         urlPublicView
//       }
//       totalPages
//       totalRecords
//       currentPage
//       rows
//       status
//       message
//     }
//   }
// `
// export const GET_IN_INVOICES_BY_ID = gql`
//   query GetInInvoiceById($id: ID!) {
//     getInInvoiceById(id: $id) {
//       data {
//         status
//         createdAt
//         updatedAt
//         id
//         idBsale
//         isReadyToAddToStockProcess
//         isProcessStarted
//         isStockAdded
//         stockAddedDate
//         items {
//           stockId
//           sku
//           qty
//           isReadyToAddedProcess
//           barCodes
//         }
//         invoiceNumber
//         invoiceDocumentType
//         urlPublicView
//       }
//       status
//       message
//     }
//   }
// `
export const GET_STOCKS_RECEPTIONS = gql`
  query GetStockReceptions($getStockReceptionsInput: PaginationInput!) {
    getStockReceptions(getStockReceptionsInput: $getStockReceptionsInput) {
      data {
        status
        createdAt
        updatedAt
        id
        isReadyToAddToStockProcess
        externalId
        isProcessStarted
        isStockAdded
        stockAddedDate
        items {
          stockId
          sku
          stockQty
          isReadyToAddedProcess
          stockBarcodes
          batchBarcode
          height
          length
          width
          weight
          productType
        }
        invoiceNumber
        note
        warehouseId
        warehouse {
          name
        }
      }
      totalPages
      totalRecords
      currentPage
      rows
      status
      message
    }
  }
`
export const GET_STOCK_RECEPTION_BY_ID = gql`
  query GetStockReceptionById($id: ID!) {
    getStockReceptionById(id: $id) {
      data {
        status
        createdAt
        updatedAt
        id
        isReadyToAddToStockProcess
        isProcessStarted
        isStockAdded
        stockAddedDate
        items {
          id
          stockId
          sku
          stockQty
          isReadyToAddedProcess
          stockBarcodes
          batchBarcode
          productType
          weight
          height
          length
          width
        }
        invoiceNumber
        note
        warehouseId
        warehouse {
          name
        }
      }
      status
      message
    }
  }
`

export const GET_STOCK_MOVEMENT_BY_ID = gql`
  query GetStockMovementById($id: ID!) {
    getStockMovementById(id: $id) {
      data {
        status
        createdAt
        updatedAt
        id
        isReadyToMoveStockProcess
        isProcessStarted
        isStockMoved
        stockMovementDate
        items {
          id
          stockId
          sku
          stockQty
          isReadyToMoveStockProcess
          stockBarcodes
          batchIdOrigin
          batchIdDestination
          movementOperation
          height
          length
          width
          weight
          productType
          barcodeMandatory
        }
        note
        warehouseOriginId
        warehouseDestinationId
        warehouseOrigin {
          name
        }
        warehouseDestination {
          name
        }
      }
      status
      message
    }
  }
`

export const GET_STOCK_MOVEMENT_STATISTICS = gql`
  query GetStockMovementStatistics {
    getStockMovementStatistics {
      data {
        totalMovements
        completedMovements
        pendingMovements
        inProgressMovements
        movementsByWarehouse {
          warehouseName
          count
          completed
          pending
        }
        movementsByMonth {
          month
          count
          completed
        }
        totalItemsMoved
        averageItemsPerMovement
      }
      status
      message
    }
  }
`

export const GET_ERP_OUT_ORDERS = gql`
  query GetErpOutOrders($input: GetErpOutOrdersInput!) {
    getErpOutOrders(input: $input) {
      data {
        id
        externalId
        documentType
        rut
        idFolio
        socialReason
        date
        items {
          sku
          description
          qty
          priceUnit
          discount
          total
          unitMeasure
          unitBusiness
          discountPercentage
        }
        externalWarehouse
        outInvoiceId
        assignedAt
        createdAt
        updatedAt
      }
      totalPages
      totalRecords
      currentPage
      rows
      status
      message
    }
  }
`

export const GET_ERP_OUT_ORDER_BY_ID = gql`
  query getErpOutOrderById($id: ID!) {
    getErpOutOrderById(id: $id) {
      data {
        id
        externalId
        documentType
        rut
        idFolio
        socialReason
        date
        items {
          sku
          description
          qty
          priceUnit
          discount
          total
          unitMeasure
          unitBusiness
          discountPercentage
        }
        externalWarehouse
        outInvoiceId
        assignedAt
        createdAt
        updatedAt
      }
      status
      message
    }
  }
`

export const GET_CATEGORIES = gql`
  query GetCategories($paginationInput: PaginationInput!) {
    getCategories(paginationInput: $paginationInput) {
      success
      message
      data {
        id
        name
        status
        createdAt
        updatedAt
      }
      currentPage
      totalPages
      rows
      total
    }
  }
`

export const GET_ALL_CATEGORIES = gql`
  query GetAllCategories {
    getAllCategories {
      success
      message
      data {
        id
        name
        status
      }
    }
  }
`

export const GET_KAME_SALE = gql`
  query GetKameSale($input: GetKameSaleInput!) {
    getKameSale(input: $input) {
      status
      message
      data {
        IdVenta
        Documento
        Rut
        Sucursal
        TipoDocumento
        Folio
        RznSocial
        Giro
        Direccion
        Ciudad
        Comuna
        Telefono
        Email
        Fecha
        FormaPago
        Descuento
        Total
        Bodega
        Vendedor
        Contacto
        ListaPrecio
      }
    }
  }
`

export const CREATE_ERP_OUT_ORDER = gql`
  mutation CreateErpOutOrder($input: GetKameSaleInput!) {
    createErpOutOrder(input: $input) {
      status
      message
      data {
        id
        externalId
        documentType
        rut
        idFolio
        socialReason
        date
        items {
          sku
          description
          qty
          priceUnit
          discount
          total
          unitMeasure
          unitBusiness
          discountPercentage
        }
        externalWarehouse
        outInvoiceId
        assignedAt
        createdAt
        updatedAt
      }
    }
  }
`

export const GET_ERP_IN_PURCHASE_ORDERS = gql`
  query GetErpInPurchaseOrders($input: GetErpInPurchaseOrdersInput!) {
    getErpInPurchaseOrders(input: $input) {
      data {
        id
        externalId
        documentType
        rut
        idFolio
        socialReason
        date
        items {
          sku
          description
          qty
          priceUnit
          discount
          total
          unitMeasure
          unitBusiness
          discountPercentage
        }
        stockReceptionId
        assignedAt
        createdAt
        updatedAt
      }
      totalPages
      totalRecords
      currentPage
      rows
      status
      message
    }
  }
`

export const GET_ERP_IN_PURCHASE_BY_ID = gql`
  query GetErpInPurchaseById($id: ID!) {
    getErpInPurchaseById(id: $id) {
      data {
        id
        externalId
        documentType
        rut
        idFolio
        socialReason
        date
        items {
          sku
          description
          qty
          priceUnit
          discount
          total
          unitMeasure
          unitBusiness
          discountPercentage
        }
        stockReceptionId
        assignedAt
        createdAt
        updatedAt
      }
      status
      message
    }
  }
`

export const GET_KAME_PURCHASE = gql`
  query GetKamePurchase($input: GetKamePurchaseInput!) {
    getKamePurchase(input: $input) {
      data {
        IdOrdenCompra
        Usuario
        Documento
        Rut
        Sucursal
        TipoDocumento
        Folio
        RznSocial
        Giro
        Direccion
        Ciudad
        Comuna
        Telefono
        Email
        Fecha
        Comentario
        FormaPago
        Afecto
        Exento
        Descuento
        TipoImpto1
        ValorImpto1
        Total
        IvanoRecuperable
        Bodega
        EsInventariable
        Vendedor
        CuentaEmpresaCliente
        Recargo
        DocumentoTipoCompra
        PorcDescuento
        PorcRecargo
        Contacto
        ListaPrecio
        FechaRecepcion
        FormaCredito
        FichaDireccion
        UsaFormatoAgenteAduana
        OtraMoneda
      }
      status
      message
    }
  }
`
