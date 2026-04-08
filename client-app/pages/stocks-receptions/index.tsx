import AdministrationLayout from '@/components/layouts'
import { ActionButton, Table, TableFooter, TableToolbar, StatusBadge } from '@/components/molecules/Table'
import { authUserHeader } from '@/graphql/authSSR'
import {
  GetStockReceptionsQuery,
  useGetStockReceptionsQuery,
  ProductTypeEnum
} from '@/graphql/graphql-types'
import { IPageBaseProps } from '@/interfaces/global.interface'
import { useDebounce } from '@/lib/hooks/useDebounce'
import { STOCK_RECEPTIONS_ROUTE } from '@/utils/routes'
import { Button } from '@/components/atoms/Button'
import { EyeIcon, InboxArrowDownIcon } from '@heroicons/react/24/outline'
import { GetServerSideProps, NextPage } from 'next'
import { useRouter } from 'next/router'
import React, { useState } from 'react'
import CreateStockReceptionDrawer from '@/components/organisms/CreateStockReceptionDrawer'
import ViewStockReceptionDrawer from '@/components/organisms/ViewStockReceptionDrawer'

type TActiveInvoice = {
  invoiceNumber: string | null
  products: {
    sku: string
    qty: number
    stockId: string
  }[]
}

const StockReceptionsPage: NextPage<IPageBaseProps> = ({ user }) => {
  const [activeInvoice, setActiveInvoice] = useState<TActiveInvoice | null>(null)
  const [isCreateDrawerOpen, setIsCreateDrawerOpen] = useState(false)
  const [searchValue, setSearchValue] = useState('')

  const router = useRouter()
  const onDebounceFuntion = useDebounce

  const { data, refetch, loading, variables } = useGetStockReceptionsQuery({
    variables: {
      getStockReceptionsInput: {
        page: 1,
        rows: 10
      }
    },
    fetchPolicy: 'network-only',
    notifyOnNetworkStatusChange: true
  })

  // Data helpers
  const items = data?.getStockReceptions?.data || []
  const totalItems = data?.getStockReceptions?.totalRecords || 0
  const currentPage = data?.getStockReceptions?.currentPage || 1
  const itemsPerPage = data?.getStockReceptions?.rows || 10
  const totalPages = data?.getStockReceptions?.totalPages || 0

  const onHandleChangePage = (page: number) => {
    refetch({
      getStockReceptionsInput: {
        ...variables?.getStockReceptionsInput,
        page
      }
    })
  }

  const onSearchInvoice = (filter: string) => {
    refetch({
      getStockReceptionsInput: {
        ...variables?.getStockReceptionsInput,
        page: 1,
        filter
      }
    })
  }

  const onHandleSearchInvoice = onDebounceFuntion(onSearchInvoice)

  const handleSearchChange = (value: string) => {
    setSearchValue(value)
    onHandleSearchInvoice(value)
  }

  function getInvoceStatus(stockReception: NonNullable<NonNullable<GetStockReceptionsQuery['getStockReceptions']>['data']>[0]) {
    if (stockReception.isStockAdded) {
      return { title: 'Completado', variant: 'success' as const }
    }
    if (stockReception.isReadyToAddToStockProcess) {
      return { title: 'Listo para agregar', variant: 'info' as const }
    }
    if (stockReception.isProcessStarted) {
      return { title: 'En proceso', variant: 'warning' as const }
    }
    return { title: 'Pendiente', variant: 'danger' as const }
  }

  const columns = [
    {
      key: 'id',
      label: '#',
      width: '60px',
      render: (_: any, row: any) => {
        const index = items.findIndex((i: any) => i.id === row.id)
        return <span style={{ fontWeight: 500, color: '#6b7280' }}>{(currentPage - 1) * itemsPerPage + index + 1}</span>
      }
    },
    {
      key: 'document',
      label: 'Documento',
      render: (_: any, row: any) => (
        <span style={{ fontWeight: 600 }}>
          {row.externalId ? `kame-${row.externalId}` : `Local-${row.id}`}
        </span>
      )
    },
    {
      key: 'warehouse',
      label: 'Almacén',
      render: (_: any, row: any) => (
        <span>{row.warehouse?.name}</span>
      )
    },
    {
      key: 'products',
      label: 'Productos',
      render: (_: any, row: any) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontWeight: 600 }}>
            {row.items.reduce((acc: number, item: any) => acc + item.stockQty, 0)} Unid.
          </span>
          <button
            onClick={() => setActiveInvoice({
              invoiceNumber: row.invoiceNumber,
              products: row.items.map((item: any) => ({
                qty: item.stockQty,
                sku: item.sku,
                stockId: item.stockId
              }))
            })}
            style={{
              border: 'none',
              background: 'transparent',
              color: '#2563eb',
              textDecoration: 'underline',
              cursor: 'pointer',
              fontSize: '0.875rem'
            }}
          >
            Ver
          </button>
        </div>
      )
    },
    {
      key: 'batches',
      label: 'Cant. Lotes',
      width: '100px',
      render: (_: any, row: any) => (
        <span style={{ textAlign: 'center', display: 'block' }}>
          {row.items.filter((item: any) => item.productType === ProductTypeEnum.BATCH).length}
        </span>
      )
    },
    {
      key: 'date',
      label: 'Fecha',
      render: (_: any, row: any) => (
        <span style={{ color: '#6b7280' }}>
          {new Date(row.createdAt).toLocaleDateString()}
        </span>
      )
    },
    {
      key: 'status',
      label: 'Estado',
      align: 'center' as const,
      render: (_: any, row: any) => {
        const status = getInvoceStatus(row)
        return <StatusBadge status={status.variant}>{status.title}</StatusBadge>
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
            icon={<InboxArrowDownIcon />}
            onClick={() => router.push(`${STOCK_RECEPTIONS_ROUTE.url}/${row.id}`)}
            title="Recibir Stock"
            disabled={row.isStockAdded}
          />
          <ActionButton
            variant="default"
            icon={<EyeIcon />}
            onClick={() => router.push(`${STOCK_RECEPTIONS_ROUTE.url}/${row.id}/view`)}
            title="Ver Detalle Completo"
          />
        </div>
      )
    }
  ]

  return (
    <AdministrationLayout pageTitle='Boletas de entrantes' user={user}>
      <div style={{ padding: '32px', background: '#f9fafb', minHeight: '100vh' }}>
        <div style={{ marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1 style={{ fontSize: '28px', fontWeight: 700, color: '#111827', margin: 0 }}>
            Recepción de Stock
          </h1>
          <Button
            variant="primary"
            size="lg"
            onClick={() => setIsCreateDrawerOpen(true)}
          >
            Crear Recepción
          </Button>
        </div>

        <div style={{ background: 'white', borderRadius: '12px', overflow: 'hidden', border: '1px solid #e5e7eb' }}>
          <TableToolbar
            title="Recepciones Registradas"
            searchValue={searchValue}
            searchPlaceholder="Buscar recepción..."
            onSearchChange={handleSearchChange}
          />

          <Table
            columns={columns}
            data={items}
            loading={loading}
            striped
            hoverable
            emptyMessage="No se encontraron recepciones de stock"
          />

          {!loading && items.length > 0 && (
            <TableFooter
              currentPage={currentPage}
              totalPages={totalPages}
              totalItems={totalItems}
              itemsPerPage={itemsPerPage}
              onPageChange={onHandleChangePage}
            />
          )}
        </div>
      </div>

      <CreateStockReceptionDrawer
        isOpen={isCreateDrawerOpen}
        onClose={() => setIsCreateDrawerOpen(false)}
        onSuccess={() => refetch()}
      />

      {activeInvoice && (
        <ViewStockReceptionDrawer
          isOpen={!!activeInvoice}
          onClose={() => setActiveInvoice(null)}
          reception={activeInvoice}
        />
      )}

    </AdministrationLayout>
  )
}

export default StockReceptionsPage

export const getServerSideProps: GetServerSideProps = (ctx) => authUserHeader(ctx)
