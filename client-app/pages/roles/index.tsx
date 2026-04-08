import AdministrationLayout from '@/components/layouts'
import { authUserHeader } from '@/graphql/authSSR'
import { useGetRolesQuery, StatusEnum } from '@/graphql/graphql-types'
import { IPageBaseProps } from '@/interfaces/global.interface'
import { useDebounce } from '@/lib/hooks/useDebounce'
import { ROLES_ROUTE } from '@/utils/routes'
import { GetServerSideProps, NextPage } from 'next'
import { useRouter } from 'next/router'
import React, { useState } from 'react'
import { Table, TableToolbar, TableFooter, StatusBadge, ActionButton } from '@/components/molecules/Table'
import { Button } from '@/components/atoms/Button'
import { PencilIcon, TrashIcon, PlusIcon, EyeIcon } from '@heroicons/react/24/outline'
import { RoleDetailModal } from '@/components/organisms/RoleDetailModal'
import Message from '@/lib/message'

const RolesPage: NextPage<IPageBaseProps> = ({ user }) => {
  const onDebounceFuntion = useDebounce
  const router = useRouter()
  const [searchValue, setSearchValue] = useState('')
  const [detailModalOpen, setDetailModalOpen] = useState(false)
  const [selectedRole, setSelectedRole] = useState<any>(null)
  const [page, setPage] = useState(1)
  const [rows, setRows] = useState(10)

  const { data: rolesResponse, loading: loadingRoles, refetch } = useGetRolesQuery({
    variables: {
      paginationInput: {
        page,
        rows,
        filter: searchValue
      }
    },
    fetchPolicy: 'network-only',
    notifyOnNetworkStatusChange: true
  })

  const roles = rolesResponse?.getRoles.data || []

  const onSearchRole = (filter: string) => {
    setPage(1)
    refetch({
      paginationInput: {
        page: 1,
        rows,
        filter
      }
    })
  }

  const onHandleSearchRole = onDebounceFuntion(onSearchRole)

  const handleSearchChange = (value: string) => {
    setSearchValue(value)
    onHandleSearchRole(value)
  }

  const onHandleViewDetails = (role: any) => {
    setSelectedRole(role)
    setDetailModalOpen(true)
  }

  const onHandleUpdate = (id: string) => {
    router.push(`${ROLES_ROUTE.url}/edit/${id}`)
  }

  const onHandleDelete = (id: string) => {
    // TODO: Implement soft delete when backend mutation is ready
    Message.errorMessage('La funcionalidad de eliminar estará disponible próximamente')
  }

  const columns = [
    {
      key: 'id',
      label: '#',
      width: '60px',
      render: (_: any, row: any) => {
        const index = roles.findIndex((r: any) => r.id === row.id)
        return <span style={{ fontWeight: 500, color: '#6b7280' }}>{index + 1}</span>
      }
    },
    {
      key: 'name',
      label: 'Nombre del Rol',
      render: (name: string, row: any) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div className="table-cell__avatar" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
            {name.charAt(0).toUpperCase()}
          </div>
          <div>
            <div style={{ fontWeight: 600, color: '#111827' }}>{name}</div>
            {row.code && <div style={{ fontSize: '13px', color: '#6b7280' }}>Código: {row.code}</div>}
          </div>
        </div>
      )
    },
    {
      key: 'description',
      label: 'Descripción',
      render: (description: string) => (
        <span style={{ color: '#6b7280' }}>
          {description ? (description.length > 50 ? description.substring(0, 50) + '...' : description) : 'Sin descripción'}
        </span>
      )
    },
    {
      key: 'usersCount',
      label: 'Usuarios',
      align: 'center' as const,
      width: '120px',
      render: (count: number) => (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
          <span style={{
            background: count > 0 ? '#dbeafe' : '#f3f4f6',
            color: count > 0 ? '#1e40af' : '#6b7280',
            padding: '4px 12px',
            borderRadius: '12px',
            fontSize: '14px',
            fontWeight: 600
          }}>
            {count} {count === 1 ? 'usuario' : 'usuarios'}
          </span>
        </div>
      )
    },
    {
      key: 'status',
      label: 'Estado',
      align: 'center' as const,
      render: (status: boolean) => (
        <StatusBadge status={status ? 'success' : 'danger'}>
          {status ? 'Activo' : 'Inactivo'}
        </StatusBadge>
      )
    },
    {
      key: 'actions',
      label: 'Acciones',
      align: 'center' as const,
      width: '160px',
      render: (_: any, row: any) => (
        <div className="table-cell__actions">
          <ActionButton
            icon={<EyeIcon />}
            onClick={() => onHandleViewDetails(row)}
            title="Ver detalles y permisos"
          />
          <ActionButton
            variant="primary"
            icon={<PencilIcon />}
            onClick={() => onHandleUpdate(row.id)}
            title="Editar rol"
          />
          <ActionButton
            variant="danger"
            icon={<TrashIcon />}
            onClick={() => onHandleDelete(row.id)}
            title="Eliminar rol"
          />
        </div>
      )
    }
  ]

  return (
    <AdministrationLayout pageTitle="Roles" user={user}>
      <div style={{ padding: '32px', background: '#f9fafb', minHeight: '100vh' }}>
        <div style={{ marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1 style={{ fontSize: '28px', fontWeight: 700, color: '#111827', margin: 0 }}>
            Roles y Permisos
          </h1>
          <Button
            variant="primary"
            size="lg"
            icon={<PlusIcon style={{ width: '20px', height: '20px' }} />}
            onClick={() => router.push(`${ROLES_ROUTE.url}/new`)}
          >
            Crear Rol
          </Button>
        </div>

        <div style={{ background: 'white', borderRadius: '12px', overflow: 'hidden', border: '1px solid #e5e7eb' }}>
          <TableToolbar
            title="Lista de Roles"
            searchValue={searchValue}
            searchPlaceholder="Buscar por nombre, código o descripción..."
            onSearchChange={handleSearchChange}
          />

          <Table
            columns={columns}
            data={roles}
            loading={loadingRoles}
            striped
            hoverable
            emptyMessage="No se encontraron roles"
          />
          <TableFooter
            totalItems={rolesResponse?.getRoles.totalRecords || 0}
            totalPages={rolesResponse?.getRoles.totalPages || 0}
            currentPage={rolesResponse?.getRoles.currentPage || 1}
            itemsPerPage={rolesResponse?.getRoles.rows || 10}
            onPageChange={(page) => setPage(page)}
            onChangeRow={(rows) => {
              setRows(rows)
              setPage(1)
            }}
          />
        </div>
      </div>

      <RoleDetailModal
        isOpen={detailModalOpen}
        onClose={() => {
          setDetailModalOpen(false)
          setSelectedRole(null)
        }}
        role={selectedRole}
      />
    </AdministrationLayout>
  )
}

export default RolesPage

export const getServerSideProps: GetServerSideProps = (ctx) => authUserHeader(ctx)
