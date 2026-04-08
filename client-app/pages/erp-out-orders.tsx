import AdministrationLayout from '@/components/layouts'
import { GetServerSideProps, NextPage } from 'next'
import React, { useState } from 'react'
import { IPageBaseProps } from '../interfaces'
import { authUserHeader } from '@/graphql/authSSR'
import { SortOrderEnum, useGetErpOutOrdersQuery } from '@/graphql/graphql-types'
import Table from '@/components/organisms/Table'
import { useDebounce } from '@/lib/hooks/useDebounce'
import { convertDateToUserTimezone, getRowNumber } from '@/helpers/index'
import { Button, Dropdown, DropdownTrigger, DropdownMenu, DropdownItem } from '@heroui/react'
import ErpOutOrderItemsModal from '@/components/molecules/ErpOutOrderItemsModal'
import AssignErpOutOrderDrawer from '@/components/molecules/AssignErpOutOrderDrawer'
import CreateKameOrderModal from '@/components/molecules/CreateKameOrderModal'
import BulkCreateKameOrderModal from '@/components/molecules/BulkCreateKameOrderModal'
import router from 'next/router'

const ErpOutOrdersPage: NextPage<IPageBaseProps> = ({ user }) => {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedOrder, setSelectedOrder] = useState<any>(null)
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const [selectedOrderForDrawer, setSelectedOrderForDrawer] = useState<any>(null)
  const [isCreateKameModalOpen, setIsCreateKameModalOpen] = useState(false)
  const [isBulkCreateModalOpen, setIsBulkCreateModalOpen] = useState(false)
  const onDebounceFuntion = useDebounce
  const { data, loading, refetch, variables } = useGetErpOutOrdersQuery({
    variables: {
      input: {
        page: 1,
        rows: 10
      }
    }
  })

  const onHandleChangeRows = (rows: number) => {
    refetch({
      input: {
        ...variables?.input,
        rows,
        page: 1
      }
    })
  }

  const onHandleChangePage = (page: number) => {
    refetch({
      input: {
        ...variables?.input,
        page
      }
    })
  }

  const onHandleSort = (sortBy: string, sortOrder: SortOrderEnum) => {
    refetch({
      input: {
        ...variables?.input,
        sortBy,
        sortOrder
      }
    })
  }

  const onSearchErpOutOrder = (filter: string) => {
    refetch({
      input: {
        ...variables?.input,
        page: 1,
        filter
      }
    })
  }

  const onHandleSearchErpOutOrder = onDebounceFuntion(onSearchErpOutOrder)

  const handleOpenItemsModal = (erpOutOrder: any) => {
    setSelectedOrder(erpOutOrder)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setSelectedOrder(null)
  }

  const handleOpenDrawer = (erpOutOrder: any) => {
    setSelectedOrderForDrawer(erpOutOrder)
    setIsDrawerOpen(true)
  }

  const handleCloseDrawer = () => {
    setIsDrawerOpen(false)
    setSelectedOrderForDrawer(null)
  }

  const handleDrawerSuccess = () => {
    // Refrescar la lista de órdenes ERP
    refetch()
    handleCloseDrawer()
  }

  const goToOutInvoice = (id: string) => {
    router.push(`/out-invoices/${id}/view`)
  }

  const handleCreateKameOrderSuccess = () => {
    // Refrescar la lista de órdenes ERP
    refetch()
  }

  const handleBulkCreateSuccess = () => {
    // Refrescar la lista de órdenes ERP
    refetch()
  }

  return (
    <AdministrationLayout user={user}>
      <div className='w-full flex justify-between mb-7'>
        <h2>Kame ERP - Ventas</h2>
        <Dropdown>
          <DropdownTrigger>
            <Button color="primary">
              Crear Orden desde Kame
            </Button>
          </DropdownTrigger>
          <DropdownMenu aria-label="Crear orden options">
            <DropdownItem 
              key="individual"
              onPress={() => setIsCreateKameModalOpen(true)}
            >
              Crear Individual
            </DropdownItem>
            <DropdownItem 
              key="bulk"
              onPress={() => setIsBulkCreateModalOpen(true)}
            >
              Carga Masiva
            </DropdownItem>
          </DropdownMenu>
        </Dropdown>
      </div>

      <Table
        tableName='Facturas de salida de Kame ERP'
        isLoading={loading}
        onSearch={onHandleSearchErpOutOrder}
        titles={[
          { name: '#' },
          { name: 'ID Externo', onUpClick: () => onHandleSort('externalId', SortOrderEnum.ASC), onDownClick: () => onHandleSort('externalId', SortOrderEnum.DESC) },
          { name: 'Tipo Documento' },
          { name: 'RUT' },
          { name: 'Folio' },
          { name: 'Razón Social', onUpClick: () => onHandleSort('socialReason', SortOrderEnum.ASC), onDownClick: () => onHandleSort('socialReason', SortOrderEnum.DESC) },
          { name: 'Items' },
          { name: 'Almacén Externo' },
          { name: 'Estado' },
          { name: 'Creación en adelog', onUpClick: () => onHandleSort('updatedAt', SortOrderEnum.ASC), onDownClick: () => onHandleSort('updatedAt', SortOrderEnum.DESC) },
          { name: 'Acciones' }
        ]}
        items={
          (data?.getErpOutOrders?.data || [])?.map((erpOutOrder, idx) => ({
            content: [
              <p key={idx} className='font-bold'>{getRowNumber(data?.getErpOutOrders?.currentPage!, data?.getErpOutOrders.rows!, idx)}</p>,
              <p key={idx}>{erpOutOrder.externalId}</p>,
              <p key={idx}>{erpOutOrder.documentType}</p>,
              <p key={idx}>{erpOutOrder.rut || 'N/A'}</p>,
              <p key={idx}>{erpOutOrder.idFolio}</p>,
              <p key={idx} className='max-w-xs truncate' title={erpOutOrder.socialReason}>
                {erpOutOrder.socialReason}
              </p>,
              <div key={idx} className='text-center'>
                <span
                  className='bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm font-medium cursor-pointer hover:bg-blue-200 transition-colors'
                  onClick={() => handleOpenItemsModal(erpOutOrder)}
                >
                  {erpOutOrder.items?.length || 0} items
                </span>
              </div>,
              <p key={idx}>{erpOutOrder.externalWarehouse || 'N/A'}</p>,
              <div key={idx}>
                {erpOutOrder.outInvoiceId
                  ? (
                  <span className='bg-green-100 text-green-800 px-2 py-1 rounded-full text-sm font-medium'>
                    Asignado
                  </span>
                    )
                  : (
                    <span className='bg-gray-100 text-gray-800 px-2 py-1 rounded-full text-sm font-medium'>
                      Pendiente
                    </span>
                    )}
              </div>,
              <p key={idx}>{convertDateToUserTimezone(new Date(erpOutOrder.createdAt))}</p>,
              <div key={idx} className="flex gap-2 justify-center">
                {!erpOutOrder.outInvoiceId
                  ? (
                  <Button
                    size="sm"
                    color="primary"
                    variant="flat"
                    onPress={() => handleOpenDrawer(erpOutOrder)}
                  >
                    Asignar a Salida
                  </Button>
                    )
                  : (
                    <span className="text-sm text-gray-500 cursor-pointer" onClick={() => goToOutInvoice(erpOutOrder.outInvoiceId!)}>Ver Salida</span>
                    )}
              </div>
            ]
          }))
        }
        itemsPerPage={data?.getErpOutOrders?.rows || 0}
        currentPage={data?.getErpOutOrders?.currentPage || 0}
        totalPages={data?.getErpOutOrders?.totalPages || 0}
        onChangeRow={onHandleChangeRows}
        onChangePage={onHandleChangePage}
      />

      <ErpOutOrderItemsModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        items={selectedOrder?.items || []}
        orderId={selectedOrder?.externalId || ''}
        socialReason={selectedOrder?.socialReason || ''}
      />

      <AssignErpOutOrderDrawer
        isOpen={isDrawerOpen}
        onClose={handleCloseDrawer}
        erpOutOrder={selectedOrderForDrawer}
        onSuccess={handleDrawerSuccess}
      />

      <CreateKameOrderModal
        isOpen={isCreateKameModalOpen}
        onClose={() => setIsCreateKameModalOpen(false)}
        onSuccess={handleCreateKameOrderSuccess}
      />

      <BulkCreateKameOrderModal
        isOpen={isBulkCreateModalOpen}
        onClose={() => setIsBulkCreateModalOpen(false)}
        onSuccess={handleBulkCreateSuccess}
      />
    </AdministrationLayout>
  )
}

export default ErpOutOrdersPage

export const getServerSideProps: GetServerSideProps = (ctx) => authUserHeader(ctx)
