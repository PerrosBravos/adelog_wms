import AdministrationLayout from '@/components/layouts'
import { ArrowsRightLeftIcon } from '@heroicons/react/24/outline'
import { ActionButton, Table, TableFooter, TableToolbar, StatusBadge } from '@/components/molecules/Table'
import { Button as AtomButton } from '@/components/atoms/Button'
import { authUserHeader } from '@/graphql/authSSR'
import { MovementOperationEnum, useGetStockMovementsQuery, StatusEnum } from '@/graphql/graphql-types'
import { IPageBaseProps } from '@/interfaces/global.interface'
import { useDebounce } from '@/lib/hooks/useDebounce'
import ViewStockMovementDrawer from '@/components/organisms/ViewStockMovementDrawer'
import CreateStockMovementDrawer from '@/components/organisms/CreateStockMovementDrawer'
import { GetServerSideProps, NextPage } from 'next'
import { useRouter } from 'next/router'
import React, { useState } from 'react'
import Message from '@/lib/message'

type TActiveInvoice = {
  modalVisibility: boolean
  products: {
    sku: string
    qty: number
    stockId: string
  }[],
  invoiceNumber: string | null | undefined
}

const StockMovementsPage: NextPage<IPageBaseProps> = ({ user }) => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const [searchValue, setSearchValue] = useState('')
  const [activeInvoiceDetail, setActiveInvoiceDetail] = useState<TActiveInvoice>({
    modalVisibility: false,
    products: [],
    invoiceNumber: null
  })

  // Router & Hooks
  const router = useRouter()
  const onDebounceFunction = useDebounce

  // Queries
  const { data, loading: loadingStockMovements, refetch, variables } = useGetStockMovementsQuery({
    variables: { getStockMovementsInput: { page: 1, rows: 10 } },
    fetchPolicy: 'network-only',
    notifyOnNetworkStatusChange: true
  })

  // List Data
  const items = data?.getStockMovements?.data || []
  const totalItems = data?.getStockMovements?.totalRecords || 0
  const currentPage = data?.getStockMovements?.currentPage || 1
  const itemsPerPage = data?.getStockMovements?.rows || 10
  const totalPages = data?.getStockMovements?.totalPages || 0

  // Event Handlers (List)
  const onHandleChangePage = (page: number) => {
    refetch({
      getStockMovementsInput: {
        ...variables?.getStockMovementsInput,
        page
      }
    })
  }

  const onSearchMovement = (filter: string) => {
    refetch({
      getStockMovementsInput: {
        ...variables?.getStockMovementsInput,
        page: 1,
        filter
      }
    })
  }
  const onHandleSearchMovement = onDebounceFunction(onSearchMovement)

  const handleSearchChange = (value: string) => {
    setSearchValue(value)
    onHandleSearchMovement(value)
  }

  // Status Badge Logic
  const getStatusBadge = (row: any) => {
    // Logic based on API flags
    if (row.isStockMoved) return { title: 'Stock Agregado', variant: 'success' as const }
    if (row.isReadyToMoveStock) return { title: 'Listo para mover', variant: 'info' as const }
    if (row.isProcessStarted) return { title: 'En proceso', variant: 'warning' as const }
    return { title: 'Pendiente', variant: 'danger' as const }
  }

  const columns = [
    {
      key: 'id',
      label: '#',
      width: '60px',
      align: 'center' as const,
      render: (_: any, row: any) => {
        const index = items.findIndex((i: any) => i.id === row.id)
        return <span style={{ fontWeight: 500, color: '#6b7280' }}>{(currentPage - 1) * itemsPerPage + index + 1}</span>
      }
    },
    {
      key: 'document',
      label: 'Número de documento',
      align: 'center' as const,
      render: (_: any, row: any) => <span style={{ fontWeight: 600 }}>stock-movement-{row.id.substring(0, 8)}...</span>
    },
    {
      key: 'route',
      label: 'Origen / Destino',
      align: 'center' as const,
      render: (_: any, row: any) => (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', flexDirection: 'column' }}>
          <span style={{ fontSize: '0.75rem', color: '#6b7280', fontWeight: 600 }}>Desde: <span style={{ color: '#111827' }}>{row.warehouseOrigin?.name}</span></span>
          <span style={{ fontSize: '0.75rem', color: '#6b7280', fontWeight: 600 }}>Para: <span style={{ color: '#111827' }}>{row.warehouseDestination?.name}</span></span>
        </div>
      )
    },
    {
      key: 'products',
      label: 'Cantidad de Productos',
      align: 'center' as const,
      render: (_: any, row: any) => (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
          <span style={{ fontWeight: 600 }}>{row.items?.length || 0} Productos</span>
          <button
            onClick={() => setActiveInvoiceDetail({
              modalVisibility: true,
              invoiceNumber: row.id,
              products: row.items.map((i: any) => ({
                sku: i.sku,
                qty: i.stockQty,
                stockId: i.stockId
              }))
            })}
            style={{
              border: 'none', background: 'transparent', color: '#2563eb', textDecoration: 'underline', cursor: 'pointer', fontSize: '0.875rem'
            }}
          >
            Ver Detalles
          </button>
        </div>
      )
    },
    {
      key: 'batches',
      label: 'Cantidad de Lotes',
      align: 'center' as const,
      render: (_: any, row: any) => (
        <span>{row.items.filter((i: any) => i.movementOperation === MovementOperationEnum.MOVE_BATCH).length}</span>
      )
    },
    {
      key: 'date',
      label: 'Fecha de Creación',
      align: 'center' as const,
      render: (_: any, row: any) => <span style={{ color: '#6b7280' }}>{new Date(row.createdAt).toLocaleDateString()}</span>
    },
    {
      key: 'status',
      label: 'Estado',
      align: 'center' as const,
      render: (_: any, row: any) => {
        const status = getStatusBadge(row)
        return <StatusBadge status={status.variant}>{status.title}</StatusBadge>
      }
    },
    {
      key: 'actions',
      label: 'Acciones',
      align: 'center' as const,
      width: '120px',
      render: (_: any, row: any) => (
        <div className="table-cell__actions" style={{ justifyContent: 'center' }}>
          <ActionButton
            variant="primary"
            icon={<ArrowsRightLeftIcon />}
            onClick={() => router.push(`/stocks-movements/${row.id}`)}
            title="Verificar y Mover"
            disabled={row.isStockMoved}
          />
        </div>
      )
    }
  ]

  return (
    <AdministrationLayout pageTitle='Movimientos de stocks' user={user}>
      <div style={{ padding: '32px', background: '#f9fafb', minHeight: '100vh' }}>
        <div style={{ marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1 style={{ fontSize: '28px', fontWeight: 700, color: '#111827', margin: 0 }}>
            Movimientos de stocks
          </h1>
          <AtomButton
            variant="primary"
            size="lg"
            onClick={() => setIsDrawerOpen(true)}
          >
            Crear Movimiento de Stock
          </AtomButton>
        </div>

        <div style={{ background: 'white', borderRadius: '12px', overflow: 'hidden', border: '1px solid #e5e7eb' }}>
          <TableToolbar
            title="Movimientos"
            searchValue={searchValue}
            searchPlaceholder="Buscar..."
            onSearchChange={handleSearchChange}
          />
          <Table
            columns={columns}
            data={items}
            loading={loadingStockMovements}
            striped
            hoverable
            emptyMessage="No se encontraron movimientos"
          />
          {!loadingStockMovements && items.length > 0 && (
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

      {/* Detail Drawer */}
      <ViewStockMovementDrawer
        isOpen={activeInvoiceDetail.modalVisibility}
        onClose={() => setActiveInvoiceDetail({ ...activeInvoiceDetail, modalVisibility: false })}
        movement={{
          id: activeInvoiceDetail.invoiceNumber || null,
          products: activeInvoiceDetail.products as any
        }}
      />

      {/* Creation Drawer */}
      <CreateStockMovementDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        onSuccess={() => refetch()}
      />

    </AdministrationLayout>
  )
}

export default StockMovementsPage

export const getServerSideProps: GetServerSideProps = (ctx) => authUserHeader(ctx)
