import AdministrationLayout from '@/components/layouts'
import { ActionButton, Table, TableFooter, TableToolbar, StatusBadge } from '@/components/molecules/Table'
import { authUserHeader } from '@/graphql/authSSR'
import {
  GetOutInvoicesQuery,
  SortOrderEnum,
  useGetOutInvoicesQuery
} from '@/graphql/graphql-types'
import { IPageBaseProps } from '@/interfaces/global.interface'
import { useDebounce } from '@/lib/hooks/useDebounce'
import { OUT_INVOICES_ROUTE } from '@/utils/routes'
import { Button } from '@/components/atoms/Button'
import { EyeIcon, TruckIcon } from '@heroicons/react/24/outline'
import { GetServerSideProps, NextPage } from 'next'
import { useRouter } from 'next/router'
import React, { useState } from 'react'
import CreateOutInvoiceDrawer from '@/components/organisms/CreateOutInvoiceDrawer'
import ViewOutInvoiceDrawer from '@/components/organisms/ViewOutInvoiceDrawer'

type TActiveInvoice = {
  invoiceNumber: string | null
  products: {
    sku: string
    qty: number
    stockId: string
  }[]
}

const Invoces: NextPage<IPageBaseProps> = ({ user }) => {
  const [activeInvoice, setActiveInvoice] = useState<TActiveInvoice | null>(null)

  const [isCreateDrawerOpen, setIsCreateDrawerOpen] = useState(false)

  const router = useRouter()
  const onDebounceFuntion = useDebounce

  const [searchValue, setSearchValue] = useState('')

  const { data, refetch, loading, variables } = useGetOutInvoicesQuery({
    fetchPolicy: 'network-only',
    variables: {
      getOutInvoicesInput: {
        page: 1,
        rows: 10
      }
    },
    notifyOnNetworkStatusChange: true
  })

  // Data helpers
  const items = data?.getOutInvoices?.data || []
  const totalItems = data?.getOutInvoices?.totalRecords || 0
  const currentPage = data?.getOutInvoices?.currentPage || 1
  const itemsPerPage = data?.getOutInvoices?.rows || 10
  const totalPages = data?.getOutInvoices?.totalPages || 0

  const onHandleChangePage = (page: number) => {
    refetch({
      getOutInvoicesInput: {
        ...variables?.getOutInvoicesInput,
        page
      }
    })
  }

  const onSearchInvoice = (filter: string) => {
    refetch({
      getOutInvoicesInput: {
        ...variables?.getOutInvoicesInput,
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

  function getInvoceStatus(invoice: NonNullable<NonNullable<GetOutInvoicesQuery['getOutInvoices']>['data']>[0]) {
    if (invoice.isStockDiscounted) {
      return { title: 'Descontado', variant: 'success' as const }
    }
    if (invoice.isReadyToDiscountProcess) {
      return { title: 'Listo para descontar', variant: 'info' as const }
    }
    if (invoice.isProcessStarted) {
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
          {row.externalId ? `kame-${row.externalId}` : `local-${row.id}`}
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
              invoiceNumber: row.note || `out-invoice-${row.id}`,
              products: row.items.map((item: any) => ({ qty: item.stockQty, sku: item.sku, stockId: item.stockId }))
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
            icon={<TruckIcon />}
            onClick={() => router.push(`${OUT_INVOICES_ROUTE.url}/${row.id}`)}
            title="Despachar"
            disabled={row.isStockDiscounted}
          />
          <ActionButton
            variant="default"
            icon={<EyeIcon />}
            onClick={() => router.push(`${OUT_INVOICES_ROUTE.url}/${row.id}/view`)}
            title="Ver Detalle Completo"
          />
        </div>
      )
    }
  ]

  return (
    <AdministrationLayout pageTitle='Stock de salida' user={user}>
      <div style={{ padding: '32px', background: '#f9fafb', minHeight: '100vh' }}>
        <div style={{ marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1 style={{ fontSize: '28px', fontWeight: 700, color: '#111827', margin: 0 }}>
            Stock de salida
          </h1>
          <Button
            variant="primary"
            size="lg"
            onClick={() => setIsCreateDrawerOpen(true)}
          >
            Crear Documento
          </Button>
        </div>

        <div style={{ background: 'white', borderRadius: '12px', overflow: 'hidden', border: '1px solid #e5e7eb' }}>
          <TableToolbar
            title="Documentos de Salida"
            searchValue={searchValue}
            searchPlaceholder="Buscar documento..."
            onSearchChange={handleSearchChange}
          />

          <Table
            columns={columns}
            data={items}
            loading={loading}
            striped
            hoverable
            emptyMessage="No se encontraron documentos de salida"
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

      <CreateOutInvoiceDrawer
        isOpen={isCreateDrawerOpen}
        onClose={() => setIsCreateDrawerOpen(false)}
        onSuccess={() => refetch()}
      />

      {activeInvoice && (
        <ViewOutInvoiceDrawer
          isOpen={!!activeInvoice}
          onClose={() => setActiveInvoice(null)}
          invoice={activeInvoice}
        />
      )}

    </AdministrationLayout>
  )
}

export default Invoces
export const getServerSideProps: GetServerSideProps = (ctx) => authUserHeader(ctx)
