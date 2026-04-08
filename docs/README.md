# Zona Portatil - System Documentation

Welcome to the technical documentation for **Zona Portatil**. This documentation details the core business flows, system architecture, and user workflows.

## 📚 Core Business Flows

### 📦 [Stock Reception](stock-reception.md)

_Receiving goods from suppliers or internal transfers._

- **Key Features**: Barcode scanning, PDF generation, Stock verification.
- **Frontend**: `/stocks-receptions`

### 🚚 [Stock Movement](stock-movement.md)

_Transferring inventory between warehouses._

- **Key Features**: Unit vs. Batch movements, Origin/Destination validation.
- **Frontend**: `/stocks-movements`

### 💰 [Sales & Out Invoices](sales-out-invoices.md)

_Processing customer sales and removing stock._

- **Key Features**: Stock discounting, Invoice validation.
- **Frontend**: `/out-invoices`

### 🛒 [Purchases & In Invoices](purchases-in-invoices.md) (WIP)

_Managing incoming supplier invoices._

- **Status**: Work in Progress (Barcode scanning disabled).
- **Frontend**: `/in-invoices`

## 🏭 Inventory & Management

### 📋 [Inventory Management](inventory-management.md)

_Managing the core data entities._

- **Products**: Unit vs. Batch items, Categories, CSV Import.
- **Warehouses**: Location management.
- **Stocks**: real-time inventory visibility (accessed via Warehouse).

### 👥 [User Management & Authentication](user-management-auth.md)

_System access control._

- **Auth**: JWT-based login.
- **Users**: User administration.
- **Roles**: ACL (Access Control List) and permissions.

---

## Technical Overview

### Stack

- **Frontend**: Next.js 15, React, Apollo Client, TailwindCSS.
- **Backend**: NestJS, GraphQL (Code First), Mongoose (MongoDB).

### Project Structure

- `/client-app`: Frontend application.
- `/backend`: API and Business Logic.
- `/docs`: This documentation.
- `analysis_report.md`: Initial system analysis (located in artifacts).
