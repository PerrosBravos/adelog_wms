import AdministrationLayout from '@/components/layouts'
import { GetServerSideProps, NextPage } from 'next'
import React, { useState } from 'react'
import { IPageBaseProps } from '@/interfaces/index'
import { authUserHeader } from '@/graphql/authSSR'
import { useGetWarehousesQuery, useCreateWarehouseMutation, useUpdateWarehouseMutation, WarehouseTypeEnum, StatusEnum } from '@/graphql/graphql-types'
import { useDisclosure } from '@heroui/react'
import { Button } from '@/components/atoms/Button'
import { Modal } from '@/components/molecules/Modal'
import WarehouseForm from '@/components/organisms/forms/warehouses/WarehouseForm'
import WarehouseCard from '@/components/molecules/WarehouseCard'
import { WarehouseFormInput } from '@/components/organisms/forms/warehouses/types'
import { WarehouseRow } from '@/components/organisms/warehouses/Table/columns'
import Message from '@/lib/message'
import { useDebounce } from '@/lib/hooks/useDebounce'
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline'
import { TableFooter, TableToolbar } from '@/components/molecules/Table'

const WarehousesPage: NextPage<IPageBaseProps> = ({ user }) => {
  // State
  const { isOpen, onOpen, onOpenChange } = useDisclosure()
  const [editingWarehouse, setEditingWarehouse] = useState<WarehouseRow | null>(null)

  // Pagination & Filter State
  const [page, setPage] = useState(1)
  const rowsPerPage = 12
  const [inputValue, setInputValue] = useState('')
  const [searchTerm, setSearchTerm] = useState('')

  // Debounce search update
  const debouncedSetSearch = useDebounce((val: string) => {
    setSearchTerm(val)
    setPage(1)
  }, 500)

  // Handle Input Change
  const handleSearchChange = (val: string) => {
    setInputValue(val)
    debouncedSetSearch(val)
  }

  // Queries
  const { data, loading, refetch } = useGetWarehousesQuery({
    variables: {
      paginationInput: {
        page: page,
        rows: rowsPerPage,
        filter: searchTerm
      }
    },
    fetchPolicy: 'network-only'
  })

  // Calculate total pages (using correct field totalRecords)
  const totalItems = data?.getWarehouses.totalRecords || 0
  const totalPages = Math.ceil(totalItems / rowsPerPage)

  const [createWarehouse, { loading: isCreating }] = useCreateWarehouseMutation()
  const [updateWarehouse, { loading: isUpdating }] = useUpdateWarehouseMutation()

  // Handlers
  const handleCreate = async (formData: WarehouseFormInput) => {
    try {
      const code = formData.name.trim().toLowerCase().replace(/\s+/g, '-')

      const { data: res } = await createWarehouse({
        variables: {
          createWarehouseInput: {
            name: formData.name,
            warehouseType: formData.warehouseType,
            status: formData.status ?? true,
            code: code,
            officeId: 'default-office'
          }
        }
      })

      if (res?.createWarehouse.status === StatusEnum.OK) {
        Message.okMessage('Almacén creado correctamente')
        refetch()
        onOpenChange()
      } else {
        Message.errorMessage(res?.createWarehouse.message || 'Error al crear almacén')
      }
    } catch (error) {
      console.error(error)
      Message.errorMessage('Error al crear almacén')
    }
  }

  const handleUpdate = async (formData: WarehouseFormInput) => {
    if (!editingWarehouse) return

    try {
      const { data: res } = await updateWarehouse({
        variables: {
          id: editingWarehouse.id,
          updateWarehouseInput: {
            name: formData.name,
            warehouseType: formData.warehouseType,
            status: formData.status
          }
        }
      })

      if (res?.updateWarehouse.status === StatusEnum.OK) {
        Message.okMessage('Almacén actualizado correctamente')
        refetch()
        onOpenChange()
        setEditingWarehouse(null)
      } else {
        Message.errorMessage(res?.updateWarehouse.message || 'Error al actualizar almacén')
      }
    } catch (error) {
      console.error(error)
      Message.errorMessage('Error al actualizar almacén')
    }
  }

  const handleToggleStatus = async (id: string, currentStatus: boolean) => {
    try {
      await updateWarehouse({
        variables: {
          id,
          updateWarehouseInput: {
            status: !currentStatus
          }
        }
      })
      Message.okMessage(`Almacén ${!currentStatus ? 'activado' : 'desactivado'}`)
      refetch()
    } catch (error) {
      console.error(error)
      Message.errorMessage('Error al cambiar estado')
    }
  }

  const handleEdit = (warehouse: WarehouseRow) => {
    setEditingWarehouse(warehouse)
    onOpen()
  }

  const handleClose = () => {
    onOpenChange()
    setTimeout(() => setEditingWarehouse(null), 200)
  }

  return (
    <AdministrationLayout pageTitle='Almacenes' user={user}>
      <div style={{ padding: '32px', background: '#f9fafb', minHeight: '100vh' }}>

        {/* Header OUTSIDE table container */}
        <div style={{ marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1 style={{ fontSize: '28px', fontWeight: 700, color: '#111827', margin: 0 }}>
            Almacenes
          </h1>
          <Button
            color="primary"
            size="lg"
            onClick={() => {
              setEditingWarehouse(null)
              onOpen()
            }}
            className="bg-[#0f172a]"
          >
            Crear Almacén
          </Button>
        </div>

        {/* Table Container (White Card) */}
        <div className="table">

          {/* Toolbar INSIDE table container (Search only) */}
          <TableToolbar
            searchValue={inputValue}
            onSearchChange={handleSearchChange}
            searchPlaceholder="Buscar Almacén..."
          />

          {/* Content (Grid instead of Table) */}
          <div style={{ padding: '24px' }}>
            <div className='warehouses-grid mb-8'>
              {loading &&
                Array.from(Array(rowsPerPage).keys()).map((_, idx) => (
                  <div key={idx} className='warehouse-card-skeleton'></div>
                ))
              }
              {data?.getWarehouses.data?.map((warehouse) => (
                <WarehouseCard
                  key={warehouse.id}
                  warehouse={warehouse}
                  onEdit={() => handleEdit(warehouse)}
                  onToggleStatus={(val) => handleToggleStatus(warehouse.id, val)}
                />
              ))}
            </div>

            {(data?.getWarehouses.data?.length || 0) === 0 && !loading && (
              <div style={{ textAlign: 'center', padding: '60px 20px', color: '#6b7280' }}>
                <MagnifyingGlassIcon style={{ width: '48px', height: '48px', margin: '0 auto 16px', opacity: 0.2 }} />
                <p style={{ fontSize: '1.1rem', fontWeight: 500 }}>No se encontraron almacenes</p>
                <p style={{ fontSize: '0.9rem', opacity: 0.7 }}>Intenta con otros términos de búsqueda</p>
              </div>
            )}
          </div>

          {/* Footer INSIDE table container */}
          {totalItems > 0 && (
            <TableFooter
              currentPage={page}
              totalPages={totalPages}
              totalItems={totalItems}
              itemsPerPage={rowsPerPage}
              onPageChange={setPage}
            />
          )}
        </div>
      </div>

      <Modal
        isOpen={isOpen}
        onClose={handleClose}
        title={editingWarehouse ? 'Editar Almacén' : 'Crear Almacén'}
      >
        <WarehouseForm
          isEdit={!!editingWarehouse}
          defaultValues={editingWarehouse ? {
            name: editingWarehouse.name,
            warehouseType: editingWarehouse.warehouseType as WarehouseTypeEnum,
            status: editingWarehouse.status ?? true
          } : undefined}
          onSubmit={editingWarehouse ? handleUpdate : handleCreate}
          onCancel={handleClose}
          isLoading={isCreating || isUpdating}
        />
      </Modal>

    </AdministrationLayout>
  )
}

export default WarehousesPage

export const getServerSideProps: GetServerSideProps = (ctx) => authUserHeader(ctx)
