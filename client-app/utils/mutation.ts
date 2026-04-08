import { gql } from '@apollo/client'

export const CREATE_USER = gql`
  mutation CreateUser($createUserInput: CreateUserInput!) {
    createUser(createUserInput: $createUserInput) {
      status
      message
    }
  }
`
export const UPDATE_USER = gql`
  mutation UpdateUser($updateUserInput: UpdateUserInput!) {
    updateUser(updateUserInput: $updateUserInput) {
      status
      message
    }
  }
`
export const DELETE_USER = gql`
  mutation DeleteUser($id: ID!) {
    deleteUser(id: $id) {
      status
      message
      data {
        id
        name
        lastName
        email
        status
      }
    }
  }
`
export const CREATE_ROLE = gql`
  mutation CreateRole($createRoleInput: CreateRoleInput!) {
    createRole(createRoleInput: $createRoleInput) {
      status
      message
    }
  }
`
export const UPDATE_ROLE = gql`
  mutation UpdateRole($updateRoleInput: UpdateRoleInput!) {
    updateRole(updateRoleInput: $updateRoleInput) {
      status
      message
    }
  }
`
export const ADD_ITEMS_BARCODE_OF_OUT_INVOICE = gql`
  mutation AddItemsBarcodeOfOutInvoice($outInvoiceInput: AddBarcodesOutInvoiceDto!) {
    addItemsBarcodeOfOutInvoice(outInvoiceInput: $outInvoiceInput) {
      status
      message
    }
  }
`
export const REMOVE_ITEMS_BARCODES_OF_OUT_INVOICE = gql`
  mutation RemoveItemBarcodesOfOutInvoice($outInvoiceInput: RemoveBarcodesOutInvoiceDto!) {
    removeItemBarcodesOfOutInvoice(outInvoiceInput: $outInvoiceInput) {
      message
      status
    }
  }
`
export const ADD_BATCH_ORIGIN_TO_OUT_INVOICE = gql`
  mutation AddBatchOriginToOutInvoice($addBatchOriginInput: AddBatchOriginToOutInvoiceInput!) {
    addBatchOriginToOutInvoice(addBatchOriginInput: $addBatchOriginInput) {
      status
      message
    }
  }
`
export const REMOVE_BATCH_ORIGIN_FROM_OUT_INVOICE = gql`
  mutation RemoveBatchOriginFromOutInvoice($removeBatchOriginInput: RemoveBatchOriginFromOutInvoiceInput!) {
    removeBatchOriginFromOutInvoice(removeBatchOriginInput: $removeBatchOriginInput) {
      status
      message
    }
  }
`
export const DISCOUNT_STOCK_FROM_OUT_INVOIE = gql`
  mutation DiscountStockFromOutInvoice($outInvoiceId: ID!) {
    discountStockFromOutInvoice(outInvoiceId: $outInvoiceId) {
      status
      message
    }
  }
`
export const ADD_ITEMS_BARCODE_OF_STOCK_RECEPTION = gql`
  mutation addItemsBarcodeOfStockReception($stockReceptionInput: AddBarcodeStockReceptionDto!) {
    addItemsBarcodeOfStockReception(stockReceptionInput: $stockReceptionInput) {
      message
      status
    }
  }
`
export const REMOVE_ITEMS_BARCODE_OF_STOCK_RECEPTION = gql`
  mutation removeItemBarcodesOfStockReception($stockReceptionInput: RemoveBarcodeStockReceptionDto!) {
    removeItemBarcodesOfStockReception(stockReceptionInput: $stockReceptionInput) {
      message
      status
    }
  }
`
export const ADD_STOCK_FROM_STOCK_RECEPTION = gql`
  mutation addStockFromStockReception($stockReceptionId: ID!) {
    addStockFromStockReception(stockReceptionId: $stockReceptionId) {
      message
      status
    }
  }
`
export const SYNC_STOCK_BSALE = gql`
  mutation SyncStockBsale($stockId: ID!) {
    syncStockBsale(stockId: $stockId) {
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
        sku
        externalQuantityReserved
        externalQuantityAvailable
        externalQuantityLastUpdated
        stockBarCodes
      }
      status
      message
    }
  }
`
export const CREATE_OUT_INVOICE = gql`
  mutation createOutInvoice($createOutInvoiceInput: CreateOutInvoiceInput!) {
    createOutInvoice(createOutInvoiceInput: $createOutInvoiceInput) {
      status
      message
      data {
        id
      }
  }
  }
`
export const CREATE_STOCK_RECEPTION = gql`
  mutation createStockReception($createStockReceptionInput: CreateStockReceptionInput!) {
    createStockReception(createStockReceptionInput: $createStockReceptionInput) {
      status
      message
      data {
        id
      }
    }
  }
`
export const CREATE_PRODUCT = gql`
  mutation createProduct($createProductInput: CreateProductInput!) {
    createProduct(createProductInput: $createProductInput) {
      status
      message
      data {
        id
        code
        description
        status
        createdAt
        updatedAt
      }
    }
  }
`

export const CREATE_PRODUCTS_BATCH = gql`
  mutation createProductsBatch($createProductsBatchInput: CreateProductsBatchInput!) {
    createProductsBatch(createProductsBatchInput: $createProductsBatchInput) {
      status
      message
      data
    }
  }
`

export const UPDATE_PRODUCT = gql`
  mutation updateProduct($id: ID!, $updateProductInput: UpdateProductInput!) {
    updateProduct(id: $id, updateProductInput: $updateProductInput) {
      status
      message
      data {
        id
        externalVariantId
        productTitle
        description
        height
        length
        width
        weight
        defaultBatchHeight
        defaultBatchLength
        defaultBatchWidth
        defaultBatchWeight
        code
        status
        createdAt
        updatedAt
      }
    }
  }
`
export const ADD_BATCH_BARCODE_OF_STOCK_RECEPTION = gql`
  mutation addBatchBarcodeOfStockReception($stockReceptionInput: AddBatchBarcodeDto!) {
    addBatchBarcodeOfStockReception(stockReceptionInput: $stockReceptionInput) {
      message
      status
    }
  }
`
export const REMOVE_BATCH_BARCODE_OF_STOCK_RECEPTION = gql`
  mutation removeBatchBarcodeOfStockReception($stockReceptionInput: RemoveBatchBarcodeDto!) {
    removeBatchBarcodeOfStockReception(stockReceptionInput: $stockReceptionInput) {
      message
      status
    }
  }
`
export const CREATE_STOCK_MOVEMENT = gql`
  mutation createStockMovement($createStockMovementInput: CreateStockMovementInput!) {
    createStockMovement(createStockMovementInput: $createStockMovementInput) {
      status
      message
      data {
        id
      }
    }
  }
`

export const ADD_BARCODES_TO_STOCK_MOVEMENT = gql`
  mutation addCodebarStockMovement($addBarcodesInput: AddBarcodesStockMovementDto!) {
    addCodebarStockMovement(addBarcodesInput: $addBarcodesInput) {
      status
      message
      data {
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
    }
  }
`

export const REMOVE_BARCODES_FROM_STOCK_MOVEMENT = gql`
  mutation removeCodebarFromStockMovement($removeBarcodesInput: RemoveBarcodesStockMovementDto!) {
    removeCodebarFromStockMovement(removeBarcodesInput: $removeBarcodesInput) {
      status
      message
      data {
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
    }
  }
`

export const ADD_BATCH_ORIGIN_TO_STOCK_MOVEMENT = gql`
  mutation addBatchOriginToStockMovement($addBatchOriginInput: AddBatchOriginToStockMovementDto!) {
    addBatchOriginToStockMovement(addBatchOriginInput: $addBatchOriginInput) {
      status
      message
      data {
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
    }
  }
`

export const REMOVE_BATCH_ORIGIN_FROM_STOCK_MOVEMENT = gql`
  mutation removeBatchOriginFromStockMovement($removeBatchOriginInput: RemoveBatchOriginFromStockMovementDto!) {
    removeBatchOriginFromStockMovement(removeBatchOriginInput: $removeBatchOriginInput) {
      status
      message
      data {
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
    }
  }
`
export const ADD_STOCK_FROM_STOCK_MOVEMENT = gql`
  mutation addStockFromStockMovement($stockMovementId: ID!) {
    addStockFromStockMovement(stockMovementId: $stockMovementId) {
      message
      status
      data {
        id
      }
    }
  }
`

export const CREATE_WAREHOUSE = gql`
  mutation createWarehouse($createWarehouseInput: CreateWarehouseInput!) {
    createWarehouse(createWarehouseInput: $createWarehouseInput) {
      status
      message
      data {
        id
        name
        code
        officeId
        warehouseType
        status
        createdAt
        updatedAt
      }
    }
  }
`

export const UPDATE_WAREHOUSE = gql`
  mutation updateWarehouse($id: ID!, $updateWarehouseInput: UpdateWarehouseInput!) {
    updateWarehouse(id: $id, updateWarehouseInput: $updateWarehouseInput) {
      status
      message
      data {
        id
        name
        code
        officeId
        warehouseType
        status
        createdAt
        updatedAt
      }
    }
  }
`

export const ASSIGN_OUT_INVOICE_TO_ERP_OUT_ORDER = gql`
  mutation assignOutInvoiceToErpOutOrder($input: AssignOutInvoiceInput!) {
    assignOutInvoiceToErpOutOrder(input: $input) {
      status
      message
    }
  }
`

export const CREATE_CATEGORY = gql`
  mutation CreateCategory($createCategoryInput: CreateCategoryInput!) {
    createCategory(createCategoryInput: $createCategoryInput) {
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

export const UPDATE_CATEGORY = gql`
  mutation UpdateCategory($id: ID!, $updateCategoryInput: UpdateCategoryInput!) {
    updateCategory(id: $id, updateCategoryInput: $updateCategoryInput) {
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

export const DELETE_CATEGORY = gql`
  mutation DeleteCategory($id: ID!) {
    deleteCategory(id: $id) {
      success
      message
    }
  }
`

export const ASSIGN_STOCK_RECEPTION_TO_ERP_IN_PURCHASE = gql`
  mutation AssignStockReceptionToErpInPurchase($input: AssignStockReceptionInput!) {
    assignStockReceptionToErpInPurchase(input: $input) {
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
        stockReceptionId
        assignedAt
        createdAt
        updatedAt
      }
    }
  }
`

export const CREATE_ERP_IN_PURCHASE = gql`
  mutation CreateErpInPurchase($input: GetKamePurchaseInput!) {
    createErpInPurchase(input: $input) {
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
        stockReceptionId
        assignedAt
        createdAt
        updatedAt
      }
    }
  }
`
