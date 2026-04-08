# Inventory Management: Products, Warehouses, and Stocks

## Overview

Inventory management is the core of the system, comprising three main entities:

1.  **Products**: The catalog of items (SKUs) defined in the system.
2.  **Warehouses**: Physical locations where stock is stored.
3.  **Stock**: The quantity of a specific Product in a specific Warehouse.

## 1. Products

**Page**: `/products` (`client-app/pages/products.tsx`)

### Features

- **CRUD Operations**: Create, Read, Update, Inactivate products.
- **Product Types**:
  - **Individual (Unit)**: Tracked by count. Can have unique barcodes.
  - **Batch (Lote)**: Tracked by batch. Has default dimensions (height, length, width, weight).
- **CSV Import**: Support for "Massive Product Uploader" via CSV.
- **Categories**: Managed via a separate modal/flow within the products page.

### Backend

- **Module**: `ProductsModule`
- **Service**: `ProductsService`
- **Schema**: `Product`, `Category`.

## 2. Warehouses

**Page**: `/warehouses` (`client-app/pages/warehouses/index.tsx`)

### Features

- **Management**: Create and Edit warehouses.
- **Types**: Defined by `WarehouseTypeEnum` (Sales, Rent, Maintenance).
- **Status**: Active/Inactive.

### Backend

- **Repo**: `WarehouseRepository`.

## 3. Stocks (Visibility)

**Page**: `/warehouses/[warehouseId]/stocks`

- _Note_: This page is accessed via deep link (e.g., clicking on a warehouse or navigating manually), as it provides the inventory view for a specific location.

### Features

- **Table View**: Lists all Products available in the Warehouse.
- **Details**:
  - **Qty**: Total quantity available.
  - **Barcodes**: View list of specific serials/barcodes for Unit products.
  - **Batches**: View list of batches (`batchBarcode`, `stockQty`) for Batch products.
- **History**: Button to "Ver Historial" (links to `/warehouses/[id]/stocks/[stockId]`).

### Backend

- **Module**: `StocksModule`
- **Service**: `StocksService`
- **Query**: `getStocks(warehouseId)` returns the aggregated stock data.
