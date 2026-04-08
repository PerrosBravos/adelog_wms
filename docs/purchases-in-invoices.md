# Purchases & In Invoices Flow

> [!WARNING]
> This flow is currently **Work in Progress (WIP)**. The frontend components and backend logic for barcode scanning are currently disabled or commented out in the codebase.

## Overview

The Purchases flow is intended to handle incoming invoices (**In Invoices**) and the process of adding purchased stock to inventory. It differs from Stock Reception (which handles internal transfers/receptions) by specifically dealing with external vendor invoices.

## Frontend Architecture

**Pages**:

- List: `/in-invoices` (`client-app/pages/in-invoices/index.tsx`) - _Currently active but creates no functional components._
- Form: `client-app/components/organisms/forms/inInvoice/index.tsx` - _Currently commented out._

### Intended User Workflow (Based on Code Analysis)

1.  **View Invoice**: User views an incoming invoice document.
2.  **Validation**:
    - User scans barcodes to verify received items match the invoice.
    - System tracks `isReadyToAddedProcess` (status of scanning).
3.  **Finalization**:
    - User clicks "Agregar Stock" (`useAddStockFromInInvoiceMutation`).
    - The system updates stock levels in the specified warehouse.

## Backend Architecture

**Module**: `InInvoicesModule`
**Service**: `InInvoicesService` (`backend/src/graphql/inInvoices/inInvoices.service.ts`)

### Key Methods (Planned/Disabled)

- `createInInvoice`: Creates the invoice record (Active).
- `addCodeBarToInInvoice`: (Commented out) Would validate and link barcodes to the invoice.
- `addStockFromInInvoice`: (Implied) Would execute the final stock addition.

### Data Model

- **InInvoice**: Contains `items`, `invoiceNumber`, `urlPublicView`, and status flags like `isStockAdded`.
