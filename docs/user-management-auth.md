# User Management & Authentication

## Overview

This module manages system access, user identities, and permission roles (ACL). It ensures only authorized users can access specific features based on their assigned role.

## 1. Authentication

**Service**: `UsersService` (Backend)
**Frontend**: `/login` (`client-app/pages/login.tsx`)

### Workflow

1.  **Login**: User submits email/password.
2.  **Mutation**: `login(email, password)` is called via `UsersResolver`.
3.  **Token**: Backend validates credentials and returns a **JWT Token**.
4.  **Storage**: Frontend stores the token in cookies (`USER_TOKEN_COOKIE`).
5.  **Protection**: Middleware (`AuthMiddleware` in NestJS) valides the token on subsequent requests.

## 2. User Management

**Page**: `/users` (`client-app/pages/users/index.tsx`)

### Features

- **List**: View users with status, role, and contact info.
- **CRUD**: Create (`createUser`), Update (`updateUser`), and manage specific users.
- **Structure**: Users are linked to a **Role** (`roleId`).

### Backend

- **Resolver**: `UsersResolver` (Handles both User and Role logic).
- **Service**: `UsersService`.

## 3. Role Management (ACL)

**Page**: `/roles` (`client-app/pages/roles/index.tsx`)

### Features

- **Roles**: Define sets of permissions (e.g., Admin, Warehouse Manager).
- **Permissions**: Roles are assigned access to specific **Pages** and **Modules**.
- **Granularity**:
  - **Read (R)**: View access.
  - **Read/Write (RW)**: Edit access.
  - **None**: No access.

### Backend

- **Entities**: `Role`, `Page`.
- **Guards**: `RequireAuthGuard` and `@GuardPermissionRequested` decorator enforce role-based access at the resolver level.
