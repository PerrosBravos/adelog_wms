# Stock Movement Flow

## Overview

The Stock Movement flow manages the transfer of inventory from an **Origin Warehouse** to a **Destination Warehouse**. It supports moving individual units (by scanning barcodes) or entire batches.

## Frontend Architecture

**Page**: `/stocks-movements`
**Key Component**: `RegisterStockMovementForm` (`client-app/components/organisms/forms/stockMovement/index.tsx`)

### User Workflow

1.  **View Movement**: User opens a Stock Movement ID. The UI shows Origin and Destination warehouses.
2.  **Item List**: Displays items to be moved, including their SKU, quantity, and **Movement Operation** type:
    - `MOVE_STOCKS`: Moving individual units.
    - `MOVE_BATCH`: Moving a specific batch.
    - `MOVE_STOCKS_BATCH`: Moving specific units from a batch.
3.  **Scanning/Selection**:
    - **Unit**: User adds barcodes (`addCodebarStockMovement`). Frontend filters available barcodes from the origin stock.
    - **Batch**: User selects a batch from the origin stock (`addBatchOriginToStockMovement`).
4.  **Completion**: When all items are valid (`isReadyToMoveStockProcess`), the user clicks "Agregar movimiento" to finalize.

### Key GraphQL Mutations

- `addCodebarStockMovement`: Adds scanned barcodes to the movement items.
- `addBatchOriginToStockMovement`: Specifies which batch ID from the origin to move.
- `addStockFromStockMovement`: Executes the transfer.

## Backend Architecture

**Module**: `StockMovementsModule`
**Service**: `StockMovementsService` (`backend/src/graphql/stockMovements/stockMovements.service.ts`)

### Business Logic

1.  **Creation**: `createStockMovement` sets up the transfer Intent.
2.  **Validation** (`addCodeBar...` / `addBatchOrigin...`):
    - Verifies that the `stockId` exists in the **Origin Warehouse**.
    - Checks if the Stock allows/requires barcodes.
    - Updates the movement document.
    - **Ready Check**: `tryToChangeProcessStockMovementReady` verifies if the added barcodes/batches match the required quantity.
3.  **Execution**:
    - Uses a **Transaction** (Mongoose Session) to ensure atomicity.
    - Decrements stock/barcodes from Origin.
    - Increments stock/barcodes in Destination.
    - Handles Batch transfers by moving the specific batch object.

### Movement Types

- **Unit**: Requires explicit list of barcodes to move.
- **Batch**: Queries the `batches` array in the Stock document.
