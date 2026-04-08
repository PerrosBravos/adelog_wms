import AdministrationLayout from '@/components/layouts'
import { authUserHeader } from '@/graphql/authSSR'
import { useGetUsersQuery, useDeleteUserMutation, StatusEnum } from '@/graphql/graphql-types'
import { IPageBaseProps } from '@/interfaces/global.interface'
import { useDebounce } from '@/lib/hooks/useDebounce'
import { GetServerSideProps, NextPage } from 'next'
import { useRouter } from 'next/router'
import React, { useState } from 'react'
import { Table, TableToolbar, TableFooter, StatusBadge, ActionButton } from '@/components/molecules/Table'
import { Button } from '@/components/atoms/Button'
import { PencilIcon, TrashIcon, PlusIcon } from '@heroicons/react/24/outline'
import { ConfirmModal } from '@/components/molecules/Modal'
import Message from '@/lib/message'
import UserEditDrawer from '@/components/organisms/UserEditDrawer'
import UserNewDrawer from '@/components/organisms/UserNewDrawer'

const UserPage: NextPage<IPageBaseProps> = ({ user }) => {
  const onDebounceFuntion = useDebounce
  const router = useRouter()
  const [searchValue, setSearchValue] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage] = useState(10)
  const [deleteModalOpen, setDeleteModalOpen] = useState(false)
  const [userToDelete, setUserToDelete] = useState<{ id: string; name: string } | null>(null)

  // Drawer States
  const [editDrawerOpen, setEditDrawerOpen] = useState(false)
  const [createDrawerOpen, setCreateDrawerOpen] = useState(false)
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null)

  const { data: usersResponse, loading: loadingUsers, refetch } = useGetUsersQuery({
    fetchPolicy: 'network-only',
    notifyOnNetworkStatusChange: true,
    variables: {
      paginationInput: {
        page: currentPage,
        rows: itemsPerPage,
        filter: searchValue
      }
    }
  })

  const [deleteUser, { loading: deletingUser }] = useDeleteUserMutation({
    onCompleted(data) {
      if (data.deleteUser.status === StatusEnum.OK) {
        Message.okMessage(data.deleteUser.message)
        setDeleteModalOpen(false)
        setUserToDelete(null)
        refetch()
      } else {
        Message.errorMessage(data.deleteUser.message)
      }
    },
    onError(error) {
      Message.errorMessage('Error al eliminar usuario')
      console.error(error)
    }
  })

  const users = usersResponse?.getUsers.data || []
  const totalItems = usersResponse?.getUsers.totalRecords || 0
  const totalPages = Math.ceil(totalItems / itemsPerPage)

  const onHandleUpdate = (id: string) => {
    setSelectedUserId(id)
    setEditDrawerOpen(true)
  }

  const onHandleCreate = () => {
    setCreateDrawerOpen(true)
  }

  const onHandleDelete = (id: string, name: string) => {
    setUserToDelete({ id, name })
    setDeleteModalOpen(true)
  }

  const confirmDelete = () => {
    if (userToDelete) {
      deleteUser({
        variables: {
          id: userToDelete.id
        }
      })
    }
  }

  const onSearchUser = (filter: string) => {
    setCurrentPage(1)
    refetch({
      paginationInput: {
        page: 1,
        rows: itemsPerPage,
        filter
      }
    })
  }

  const onHandleSearchUser = onDebounceFuntion(onSearchUser)

  const handleSearchChange = (value: string) => {
    setSearchValue(value)
    onHandleSearchUser(value)
  }

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
    refetch({
      paginationInput: {
        page,
        rows: itemsPerPage,
        filter: searchValue
      }
    })
  }

  const columns = [
    {
      key: 'id',
      label: '#',
      width: '60px',
      render: (_: any, row: any) => {
        const index = users.findIndex((u: any) => u.id === row.id)
        return <span style={{ fontWeight: 500, color: '#6b7280' }}>{index + 1}</span>
      }
    },
    {
      key: 'name',
      label: 'Nombre y Apellido',
      render: (_: any, row: any) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div className="table-cell__avatar">
            {(row.name?.charAt(0) || 'U').toUpperCase()}
            {(row.lastName?.charAt(0) || '').toUpperCase()}
          </div>
          <span style={{ fontWeight: 500 }}>{row.name} {row.lastName}</span>
        </div>
      )
    },
    {
      key: 'email',
      label: 'Email',
      render: (email: string) => (
        <span style={{ color: '#6b7280' }}>{email}</span>
      )
    },
    {
      key: 'roleInfo',
      label: 'Rol',
      render: (roleInfo: any) => (
        <span style={{ fontWeight: 500 }}>{roleInfo?.name || 'N/A'}</span>
      )
    },
    {
      key: 'phone',
      label: 'Teléfono',
      render: (phone: string) => (
        <span style={{ color: '#6b7280' }}>{phone || 'N/A'}</span>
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
      key: 'lastLogin',
      label: 'Último Ingreso',
      render: (lastLogin: string) => {
        if (!lastLogin) return <span style={{ color: '#9ca3af' }}>Nunca</span>
        const date = new Date(lastLogin)
        return (
          <span style={{ color: '#6b7280', fontSize: '13px' }}>
            {date.toLocaleDateString('es-CL')} {date.toLocaleTimeString('es-CL')}
          </span>
        )
      }
    },
    {
      key: 'actions',
      label: 'Acciones',
      align: 'center' as const,
      width: '120px',
      render: (_: any, row: any) => (
        <div className="table-cell__actions">
          <ActionButton
            variant="primary"
            icon={<PencilIcon />}
            onClick={() => onHandleUpdate(row.id)}
            title="Editar usuario"
          />
          <ActionButton
            variant="danger"
            icon={<TrashIcon />}
            onClick={() => onHandleDelete(row.id, `${row.name} ${row.lastName}`)}
            title="Eliminar usuario"
          />
        </div>
      )
    }
  ]

  return (
    <AdministrationLayout pageTitle="Usuarios" user={user}>
      <div style={{ padding: '32px', background: '#f9fafb', minHeight: '100vh' }}>
        <div style={{ marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1 style={{ fontSize: '28px', fontWeight: 700, color: '#111827', margin: 0 }}>
            Usuarios
          </h1>
          <Button
            variant="primary"
            size="lg"
            icon={<PlusIcon style={{ width: '20px', height: '20px' }} />}
            onClick={onHandleCreate}
          >
            Crear Usuario
          </Button>
        </div>

        <div style={{ background: 'white', borderRadius: '12px', overflow: 'hidden', border: '1px solid #e5e7eb' }}>
          <TableToolbar
            title="Lista de Usuarios"
            searchValue={searchValue}
            searchPlaceholder="Buscar por nombre o email..."
            onSearchChange={handleSearchChange}
          />

          <Table
            columns={columns}
            data={users}
            loading={loadingUsers}
            striped
            hoverable
            emptyMessage="No se encontraron usuarios"
          />

          {!loadingUsers && users.length > 0 && (
            <TableFooter
              currentPage={currentPage}
              totalPages={totalPages}
              totalItems={totalItems}
              itemsPerPage={itemsPerPage}
              onPageChange={handlePageChange}
            />
          )}
        </div>
      </div>

      <ConfirmModal
        isOpen={deleteModalOpen}
        onClose={() => {
          setDeleteModalOpen(false)
          setUserToDelete(null)
        }}
        onConfirm={confirmDelete}
        title="Eliminar Usuario"
        message={`¿Está seguro que desea eliminar al usuario "${userToDelete?.name}"? Esta acción marcará al usuario como inactivo.`}
        confirmText="Eliminar"
        cancelText="Cancelar"
        variant="danger"
        isLoading={deletingUser}
      />

      {/* Drawers */}
      <UserEditDrawer
        isOpen={editDrawerOpen}
        onClose={() => {
          setEditDrawerOpen(false)
          setSelectedUserId(null)
        }}
        userId={selectedUserId}
        onSuccess={() => refetch()}
      />

      <UserNewDrawer
        isOpen={createDrawerOpen}
        onClose={() => setCreateDrawerOpen(false)}
        onSuccess={() => refetch()}
      />

    </AdministrationLayout>
  )
}

export default UserPage

export const getServerSideProps: GetServerSideProps = (ctx) => authUserHeader(ctx)
