import AdministrationLayout from '@/components/layouts'
import { GetServerSideProps, NextPage } from 'next'
import React, { useState } from 'react'
import { IPageBaseProps } from '../interfaces'
import { authUserHeader } from '@/graphql/authSSR'
import { SortOrderEnum, useGetErpInPurchaseOrdersQuery } from '@/graphql/graphql-types'
import Table from '@/components/organisms/Table'
import { useDebounce } from '@/lib/hooks/useDebounce'
import { convertDateToUserTimezone, getRowNumber } from '@/helpers/index'
import { Button, Dropdown, DropdownTrigger, DropdownMenu, DropdownItem } from '@heroui/react'
import ErpInPurchaseItemsModal from '@/components/molecules/ErpInPurchaseItemsModal'
import AssignErpInPurchaseDrawer from '@/components/molecules/AssignErpInPurchaseDrawer'
import CreateKamePurchaseModal from '@/components/molecules/CreateKamePurchaseModal'
import BulkCreateKamePurchaseModal from '@/components/molecules/BulkCreateKamePurchaseModal'
import router from 'next/router'

const ErpInPurchaseOrdersPage: NextPage<IPageBaseProps> = ({ user }) => {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedOrder, setSelectedOrder] = useState<any>(null)
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const [selectedOrderForDrawer, setSelectedOrderForDrawer] = useState<any>(null)
  const [isCreateKameModalOpen, setIsCreateKameModalOpen] = useState(false)
  const [isBulkCreateModalOpen, setIsBulkCreateModalOpen] = useState(false)
  const onDebounceFuntion = useDebounce
  const { data, loading, refetch, variables } = useGetErpInPurchaseOrdersQuery({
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
    // Note: Sorting is not implemented in the backend for ERP In Purchase Orders
    // This function is kept for consistency with the table component
  }

  const onSearchErpInPurchaseOrder = (filter: string) => {
    refetch({
      input: {
        ...variables?.input,
        page: 1,
        filter
      }
    })
  }

  const onHandleSearchErpInPurchaseOrder = onDebounceFuntion(onSearchErpInPurchaseOrder)

  const handleOpenItemsModal = (erpInPurchase: any) => {
    setSelectedOrder(erpInPurchase)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setSelectedOrder(null)
  }

  const handleOpenDrawer = (erpInPurchase: any) => {
    setSelectedOrderForDrawer(erpInPurchase)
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

  const goToStockReception = (id: string) => {
    router.push(`/stocks-receptions/${id}/view`)
  }

  const handleCreateKamePurchaseSuccess = () => {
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
        <h2>Kame ERP - Compras</h2>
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
        tableName='Órdenes de compra de Kame ERP'
        isLoading={loading}
        onSearch={onHandleSearchErpInPurchaseOrder}
        titles={[
          { name: '#' },
          { name: 'ID Externo', onUpClick: () => onHandleSort('externalId', SortOrderEnum.ASC), onDownClick: () => onHandleSort('externalId', SortOrderEnum.DESC) },
          { name: 'Tipo Documento' },
          { name: 'RUT' },
          { name: 'Folio' },
          { name: 'Razón Social', onUpClick: () => onHandleSort('socialReason', SortOrderEnum.ASC), onDownClick: () => onHandleSort('socialReason', SortOrderEnum.DESC) },
          { name: 'Items' },
          { name: 'Estado' },
          { name: 'Creación en adelog', onUpClick: () => onHandleSort('updatedAt', SortOrderEnum.ASC), onDownClick: () => onHandleSort('updatedAt', SortOrderEnum.DESC) },
          { name: 'Acciones' }
        ]}
        items={
          (data?.getErpInPurchaseOrders?.data || [])?.map((erpInPurchase, idx) => ({
            content: [
              <p key={idx} className='font-bold'>{getRowNumber(data?.getErpInPurchaseOrders?.currentPage!, data?.getErpInPurchaseOrders.rows!, idx)}</p>,
              <p key={idx}>{erpInPurchase.externalId}</p>,
              <p key={idx}>{erpInPurchase.documentType}</p>,
              <p key={idx}>{erpInPurchase.rut || 'N/A'}</p>,
              <p key={idx}>{erpInPurchase.idFolio}</p>,
              <p key={idx} className='max-w-xs truncate' title={erpInPurchase.socialReason}>
                {erpInPurchase.socialReason}
              </p>,
              <div key={idx} className='text-center'>
                <span
                  className='bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm font-medium cursor-pointer hover:bg-blue-200 transition-colors'
                  onClick={() => handleOpenItemsModal(erpInPurchase)}
                >
                  {erpInPurchase.items?.length || 0} items
                </span>
              </div>,
              <div key={idx}>
                {erpInPurchase.stockReceptionId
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
              <p key={idx}>{convertDateToUserTimezone(new Date(erpInPurchase.createdAt))}</p>,
              <div key={idx} className="flex gap-2 justify-center">
                {!erpInPurchase.stockReceptionId
                  ? (
                    <Button
                      size="sm"
                      color="primary"
                      variant="flat"
                      onPress={() => handleOpenDrawer(erpInPurchase)}
                    >
                      Asignar a Recepción
                    </Button>
                  )
                  : (
                    <span className="text-sm text-gray-500 cursor-pointer" onClick={() => goToStockReception(erpInPurchase.stockReceptionId!)}>Ver Recepción</span>
                  )}
              </div>
            ]
          }))
        }
        itemsPerPage={data?.getErpInPurchaseOrders?.rows || 0}
        currentPage={data?.getErpInPurchaseOrders?.currentPage || 0}
        totalPages={data?.getErpInPurchaseOrders?.totalPages || 0}
        onChangeRow={onHandleChangeRows}
        onChangePage={onHandleChangePage}
      />

      <ErpInPurchaseItemsModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        items={selectedOrder?.items || []}
        orderId={selectedOrder?.externalId || ''}
        socialReason={selectedOrder?.socialReason || ''}
      />

      <AssignErpInPurchaseDrawer
        isOpen={isDrawerOpen}
        onClose={handleCloseDrawer}
        erpInPurchase={selectedOrderForDrawer}
        onSuccess={handleDrawerSuccess}
      />

      <CreateKamePurchaseModal
        isOpen={isCreateKameModalOpen}
        onClose={() => setIsCreateKameModalOpen(false)}
        onSuccess={handleCreateKamePurchaseSuccess}
      />

      <BulkCreateKamePurchaseModal
        isOpen={isBulkCreateModalOpen}
        onClose={() => setIsBulkCreateModalOpen(false)}
        onSuccess={handleBulkCreateSuccess}
      />
    </AdministrationLayout>
  )
}

export default ErpInPurchaseOrdersPage

export const getServerSideProps: GetServerSideProps = (ctx) => authUserHeader(ctx)
