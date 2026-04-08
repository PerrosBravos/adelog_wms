import React from 'react'
import {
    Drawer,
    DrawerContent,
    DrawerHeader,
    DrawerBody
} from '@/components/molecules/Drawer'
import { Button, IconButton } from '@/components/atoms/Button'
import { XMarkIcon, PlusIcon, CubeIcon, Square3Stack3DIcon } from '@heroicons/react/24/outline'
import Table from '@/components/organisms/Table'
import {
    SortOrderEnum,
    Stock,
    ProductTypeEnum
} from '@/graphql/graphql-types'

interface StockSelectionDrawerProps {
    isOpen: boolean
    onClose: () => void
    isLoading: boolean
    stocks: Stock[]
    totalRecords: number
    currentPage: number
    totalPages: number
    onSearch: (filter: string) => void
    onChangePage: (page: number) => void
    onChangeRows: (rows: number) => void
    onSort: (sortBy: string, sortOrder: SortOrderEnum) => void
    selectedStockIds: string[]
    onAddStock: (stock: Stock, type: 'UNIT' | 'BATCH_FULL' | 'BATCH_PARTIAL' | 'STOCK_BATCH') => void
    onRemoveStock: (stockId: string) => void
}

const StockSelectionDrawer: React.FC<StockSelectionDrawerProps> = ({
    isOpen,
    onClose,
    isLoading,
    stocks,
    currentPage,
    totalPages,
    onSearch,
    onChangePage,
    onChangeRows,
    onSort,
    selectedStockIds,
    onAddStock,
    onRemoveStock
}) => {
    const handleOpenChange = (open: boolean) => {
        if (!open) onClose()
    }

    return (
        <Drawer isOpen={isOpen} onOpenChange={handleOpenChange} size="2xl">
            <DrawerContent>
                <DrawerHeader className="border-b border-gray-200" style={{ padding: '1rem 1.5rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#111827', margin: 0 }}>Seleccionar Stock</h3>
                        <IconButton
                            icon={<XMarkIcon style={{ width: '24px', height: '24px' }} />}
                            variant="outline"
                            onClick={onClose}
                            ariaLabel="Cerrar"
                        />
                    </div>
                </DrawerHeader>
                <DrawerBody style={{ padding: 0 }}>
                    <div style={{ padding: '1rem' }}>
                        <Table
                            fixedHeight
                            tableName='Stocks Disponibles'
                            isLoading={isLoading}
                            onSearch={onSearch}
                            titles={[
                                { name: 'SKU', onUpClick: () => onSort('sku', SortOrderEnum.ASC), onDownClick: () => onSort('sku', SortOrderEnum.DESC) },
                                { name: 'TIPO' },
                                { name: 'STOCK', onUpClick: () => onSort('qty', SortOrderEnum.ASC), onDownClick: () => onSort('qty', SortOrderEnum.DESC) },
                                { name: 'LOTES' },
                                { name: 'ACCIONES', align: 'center' }
                            ]}
                            items={
                                stocks.map((stock, idx) => ({
                                    content: [
                                        <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                                            <span style={{ fontWeight: 700, color: '#111827', fontSize: '0.9rem' }}>{stock.sku}</span>
                                            <span style={{ fontSize: '0.8rem', color: '#6b7280', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '220px', lineHeight: 1.2 }}>
                                                {stock.productInfo?.productTitle}
                                            </span>
                                        </div>,
                                        <div key={idx}>
                                            <span style={{
                                                fontSize: '0.75rem',
                                                fontWeight: 600,
                                                padding: '2px 8px',
                                                borderRadius: '4px',
                                                backgroundColor: stock.productType === ProductTypeEnum.UNIT ? '#eff6ff' : '#fff7ed',
                                                color: stock.productType === ProductTypeEnum.UNIT ? '#1e40af' : '#9a3412',
                                                textTransform: 'uppercase'
                                            }}>
                                                {stock.productType === ProductTypeEnum.UNIT ? 'Unidad' : 'Lote'}
                                            </span>
                                        </div>,
                                        <div key={idx}>
                                            <span style={{ fontWeight: 600, color: stock.qty === 0 ? '#ef4444' : '#16a34a' }}>
                                                {stock.qty}
                                            </span>
                                        </div>,
                                        <div key={idx} style={{ color: '#6b7280', fontSize: '0.9rem' }}>
                                            {stock.productType === ProductTypeEnum.UNIT ? '-' : stock.batches.length}
                                        </div>,
                                        selectedStockIds.includes(stock.id)
                                            ? (
                                                <div key={idx} style={{ display: 'flex', justifyContent: 'center' }}>
                                                    <Button
                                                        size="sm"
                                                        variant="outline"
                                                        onClick={() => onRemoveStock(stock.id)}
                                                        style={{ color: '#dc2626', borderColor: '#fecaca', backgroundColor: '#fef2f2' }}
                                                    >
                                                        Remover
                                                    </Button>
                                                </div>
                                            )
                                            : (
                                                <div key={idx} style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                                                    {stock.productType === ProductTypeEnum.UNIT ? (
                                                        <Button
                                                            size="sm"
                                                            variant="primary"
                                                            disabled={stock.qty === 0}
                                                            onClick={() => onAddStock(stock, 'UNIT')}
                                                            icon={<PlusIcon style={{ width: '16px', height: '16px' }} />}
                                                        >
                                                            Agregar
                                                        </Button>
                                                    ) : (
                                                        <>
                                                            <Button
                                                                size="sm"
                                                                variant="primary" // Assuming primary is blue/main
                                                                disabled={stock.batches.length === 0}
                                                                onClick={() => onAddStock(stock, 'BATCH_FULL')}
                                                                icon={<CubeIcon style={{ width: '16px', height: '16px' }} />}
                                                                style={{ backgroundColor: '#2563eb', borderColor: '#2563eb' }}
                                                                title="Agregar Lote Completo"
                                                            >
                                                                Lote Completo
                                                            </Button>
                                                            <Button
                                                                size="sm"
                                                                variant="outline"
                                                                disabled={stock.batches.length === 0}
                                                                onClick={() => onAddStock(stock, 'STOCK_BATCH')}
                                                                icon={<Square3Stack3DIcon style={{ width: '16px', height: '16px' }} />}
                                                                title="Sacar Unidades del Lote"
                                                            >
                                                                Unidades
                                                            </Button>
                                                        </>
                                                    )}
                                                </div>
                                            )
                                    ]
                                }))
                            }
                            itemsPerPage={10}
                            currentPage={currentPage}
                            totalPages={totalPages}
                            onChangeRow={onChangeRows}
                            onChangePage={onChangePage}
                        />
                    </div>
                </DrawerBody>
            </DrawerContent>
        </Drawer>
    )
}

export default StockSelectionDrawer
