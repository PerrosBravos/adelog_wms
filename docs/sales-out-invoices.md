# Sales & Out Invoices Flow

## Overview

The Sales flow allows for the creation and processing of outgoing invoices (**Out Invoices**). It involves selecting a warehouse, adding items (Units or Batches), validating against available inventory, and finally "discounting" the stock to update the system.

## Frontend Architecture

**Pages**:

- List/Create: `/out-invoices` (`client-app/pages/out-invoices/index.tsx`)
- Processing Form: `/out-invoices/[id]` (uses `RegisterOutInvoceForm` in `client-app/components/organisms/forms/outInvoice/index.tsx`)

### User Workflow

1.  **Creation**:
    - User selects an **Origin Warehouse**.
    - User adds items to the invoice:
      - **Stock (Units)**: Specifies SKU and Quantity.
      - **Batch**: Selects a specific batch from the available stock.
      - **Stock from Batch**: Extracts specific units from a batch.
    - The system creates an `OutInvoice` document with `status: false` (not yet discounted).

2.  **Processing (Scanning)**:
    - User opens the created invoice.
    - **Scanning**:
      - For **Units**: User scans barcodes. The system validates if the barcode belongs to the selected stock (`addItemsBarcodeOfOutInvoice`).
      - For **Batches**: User confirms the batch selection (`addBatchOriginToOutInvoice`).
    - **Validation**: The UI shows progress (e.g., "5/10 units scanned").

3.  **Finalization**:
    - Once all items are verified (`isReadyToDiscountProcess`), the user clicks "Descontar Stock".
    - The backend performs the final transaction to remove items from inventory.

## Backend Architecture

**Module**: `OutInvoicesModule`
**Service**: `OutInvoicesService` (`backend/src/graphql/outInvoices/outInvoices.service.ts`)

### Key Methods

- `createOutInvoice`: Initializes the invoice.
- `addCodeBarToOutInvoice`: Validates scanned barcodes against the `Stock` collection. Checks if the barcode exists and is available.
- `addBatchOriginToOutInvoice`: Links a specific Batch ID to the invoice item.
- `tryToChangeProcessOutInvoiceReady`: Checks if the number of scanned items matches the required quantity. Sets `isReadyToDiscountProcess`.
- `discountStockFromOutInvoice`: (Likely in a separate mutation/method not fully shown in the initial service view, but implied by frontend `useDiscountStockFromOutInvoiceMutation`). This performs the actual inventory deduction using a Mongoose session.

### Data Model

- **OutInvoice**: Contains `items` with `sku`, `stockQty`, `stockBarcodes` (array of scanned codes), `batchId` (if batch movement).
