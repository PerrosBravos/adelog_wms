# Stock Reception Flow

## Overview

The Stock Reception flow handles the process of receiving goods into a specific warehouse. It involves verifying expected items, scanning barcodes (unit or batch), and formally adding the items to the inventory.

## Frontend Architecture

**Page**: `/stocks-receptions`
**Key Component**: `RegisterStockReceptionForm` (`client-app/components/organisms/forms/stockReception/index.tsx`)

### User Workflow

1.  **View Reception**: User opens a Stock Reception (identified by ID).
2.  **Validation**: The UI displays a table of expected items (SKUs) and their quantities.
3.  **Scanning**:
    - **Unit Products**: User scans unique barcodes for each unit.
    - **Batch Products**: User scans a batch barcode or generates one.
    - _System Check_: The frontend continuously checks if scanned barcodes already exist or are valid for the SKU.
4.  **Completion**: Once all items have the required barcodes (`isReadyToAddedProcess` becomes true), the user clicks "Agregar Stock".

### Key GraphQL Mutations (Frontend)

- `addItemsBarcodeOfStockReception`: Associates scanned barcodes with the reception items.
- `addBatchBarcodeOfStockReception`: Associates a batch barcode.
- `addStockFromStockReception`: Finalizes the process, moving items into active stock.

## Backend Architecture

**Module**: `StockReceptionsModule`
**Service**: `StockReceptionsService` (`backend/src/graphql/stockReceptions/stockReceptions.service.ts`)

### Data Model

- **StockReception**: Represents the document/invoice of goods coming in.
- **ItemStockReception**: Individual SKUs within the reception, tracking `stockQty`, `scannedBarcodes`, and validation status.

### Business Logic

1.  **Creation**: `createStockReception` initializes the record. It validates that the `stockId`s provided exist.
2.  **Barcode Validation** (`addCodeBarStockReception`):
    - Verifies that the target stock exists and requires barcodes (`barcodeMandatory`).
    - Updates the repository with new barcodes.
    - **Auto-Status Update**: Calls `tryToChangeProcessStockReceptionReady` to check if all required quantities are met. If so, marks the item/reception as ready.
3.  **Finalization**: When `addStockFromStockReception` (implied, likely in resolver or another method) is called, the system:
    - Updates the `Stock` qty in the warehouse.
    - Marks the Reception as `isStockAdded: true`.

### Error Handling

- Checks for duplicate barcodes.
- Validates that the stock belongs to the correct `warehouseId`.
- Prevents adding stock if the reception is already processed.
