import React, { useState } from 'react'
import {
    Drawer,
    DrawerContent,
    DrawerHeader,
    DrawerBody,
} from '@/components/molecules/Drawer'
import {
    Button,
    IconButton
} from '@/components/atoms/Button'
import Input from '@/components/molecules/Input'
import QuantityStepper from '@/components/molecules/QuantityStepper'
import { XMarkIcon, MagnifyingGlassIcon, PlusIcon, MinusIcon } from '@heroicons/react/24/outline'
import Table from '@/components/organisms/Table'
import {
    SortOrderEnum,
    ProductTypeEnum,
} from '@/graphql/graphql-types'

interface StockReceptionSelectionDrawerProps {
    isOpen: boolean
    onClose: () => void
    isLoading: boolean
    products: any[]
    totalRecords: number
    currentPage: number
    totalPages: number
    onSearch: (filter: string) => void
    onChangePage: (page: number) => void
    onChangeRows: (rows: number) => void
    onSort: (sortBy: string, sortOrder: SortOrderEnum) => void
    selectedProductIds: string[]
    onAddProduct: (product: any, qty: number, isBatch: boolean) => void
    onRemoveProduct: (productId: string, isBatch: boolean) => void
}

const StockReceptionSelectionDrawer: React.FC<StockReceptionSelectionDrawerProps> = ({
    isOpen,
    onClose,
    isLoading,
    products,
    currentPage,
    totalPages,
    onSearch,
    onChangePage,
    onChangeRows,
    onSort,
    selectedProductIds,
    onAddProduct,
    onRemoveProduct
}) => {
    const [batchQuantities, setBatchQuantities] = useState<{ [key: number]: number }>({})
    const [searchTerm, setSearchTerm] = useState('')

    const handleOpenChange = (open: boolean) => {
        if (!open) onClose()
    }

    const handleBatchQtyChange = (idx: number, val: string) => {
        const qty = parseInt(val, 10)
        setBatchQuantities(prev => ({
            ...prev,
            [idx]: isNaN(qty) ? 1 : qty
        }))
    }

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value
        setSearchTerm(val)
        onSearch(val)
    }

    return (
        <Drawer isOpen={isOpen} onOpenChange={handleOpenChange} size="2xl">
            <DrawerContent>
                <DrawerHeader className="pb-4 border-b border-gray-200">
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', width: '100%' }}>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#111827', whiteSpace: 'nowrap' }}>Stocks Disponibles</h3>

                        <div style={{ position: 'relative', flex: 1, maxWidth: '400px' }}>
                            <div style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', display: 'flex', alignItems: 'center', pointerEvents: 'none' }}>
                                <MagnifyingGlassIcon style={{ width: '20px', height: '20px', color: '#9ca3af' }} />
                            </div>
                            <input
                                type="text"
                                placeholder="Buscar por nombre, SKU..."
                                value={searchTerm}
                                onChange={handleSearchChange}
                                style={{
                                    width: '100%',
                                    padding: '8px 12px 8px 40px',
                                    borderRadius: '8px',
                                    border: '1px solid #d1d5db',
                                    fontSize: '0.875rem',
                                    outline: 'none',
                                    transition: 'border-color 0.2s',
                                    color: '#374151',
                                    backgroundColor: '#f9fafb'
                                }}
                                onFocus={(e) => {
                                    e.target.style.borderColor = '#2563eb';
                                    e.target.style.backgroundColor = 'white';
                                }}
                                onBlur={(e) => {
                                    e.target.style.borderColor = '#d1d5db';
                                    e.target.style.backgroundColor = '#f9fafb';
                                }}
                            />
                        </div>

                        <IconButton
                            variant="outline"
                            onClick={onClose}
                            size="sm"
                            icon={<XMarkIcon style={{ width: '20px', height: '20px', color: '#6b7280' }} />}
                            ariaLabel="Cerrar"
                        />
                    </div>
                </DrawerHeader>
                <DrawerBody>
                    <Table
                        fixedHeight
                        isLoading={isLoading}
                        onSearch={onSearch}
                        titles={[
                            { name: 'SKU', onUpClick: () => onSort('code', SortOrderEnum.ASC), onDownClick: () => onSort('code', SortOrderEnum.DESC), width: '40%' },
                            { name: 'TIPO', width: '25%' },
                            { name: 'ACCIONES', width: '200px', align: 'right' }
                        ]}
                        items={
                            products.map((product, idx) => ({
                                content: [
                                    <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                                        <p style={{ fontWeight: 700, margin: 0, lineHeight: 1.2, color: '#111827' }}>{product.code}</p>
                                        <p style={{ fontSize: '0.75rem', color: '#6b7280', margin: 0, lineHeight: 1.2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '100%' }}>
                                            {product.productTitle}
                                        </p>
                                    </div>,
                                    <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                                        <p style={{ fontSize: '0.875rem', margin: 0, lineHeight: 1.2, color: '#111827' }}>{product.productType === ProductTypeEnum.UNIT ? 'Unidad' : 'Lote'}</p>
                                        <p style={{ fontSize: '0.75rem', color: '#6b7280', margin: 0, lineHeight: 1.2 }}>({product.barcodeMandatory ? 'Cód. Obligatorio' : 'Cód. Opcional'})</p>
                                    </div>,
                                    selectedProductIds.includes(product.id)
                                        ? (
                                            <div key={idx} className="flex gap-2 justify-end">
                                                <Button size="sm" variant="outline" disabled style={{ color: 'green', borderColor: 'green', cursor: 'default' }}>Agregado</Button>
                                                <Button
                                                    size="sm"
                                                    variant="danger"
                                                    onClick={() => onRemoveProduct(product.id, product.productType === ProductTypeEnum.BATCH)}
                                                >Eliminar</Button>
                                            </div>
                                        )
                                        : (
                                            <div key={idx} style={{ display: 'flex', justifyContent: 'flex-end', width: '100%', alignItems: 'center' }}>
                                                {product.productType === ProductTypeEnum.UNIT ? (
                                                    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'flex-end', gap: '4px' }}>
                                                        <Button
                                                            size="sm"
                                                            variant="primary"
                                                            style={{
                                                                backgroundColor: '#1e3a8a',
                                                                borderColor: '#1e3a8a',
                                                                minWidth: '100px',
                                                                height: '32px',
                                                                fontSize: '13px'
                                                            }}
                                                            onClick={() => onAddProduct(product, 1, false)}
                                                        >
                                                            Agregar
                                                        </Button>
                                                    </div>
                                                ) : (
                                                    <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'flex-end', gap: '16px', height: '100%' }}>
                                                        <QuantityStepper
                                                            value={batchQuantities[idx] ?? ''}
                                                            onChange={(val) => handleBatchQtyChange(idx, val)}
                                                            label="Unid. / Lote"
                                                        />

                                                        <div style={{ display: 'flex', alignItems: 'flex-start', height: '32px' }}>
                                                            <Button
                                                                size="sm"
                                                                variant="primary"
                                                                disabled={!batchQuantities[idx] || batchQuantities[idx] <= 0}
                                                                style={{
                                                                    backgroundColor: '#1e3a8a',
                                                                    borderColor: '#1e3a8a',
                                                                    height: '32px',
                                                                    minWidth: '90px',
                                                                    fontSize: '13px',
                                                                    paddingLeft: '12px',
                                                                    paddingRight: '12px'
                                                                }}
                                                                onClick={() => {
                                                                    const qty = batchQuantities[idx] ?? 0
                                                                    if (qty > 0) {
                                                                        onAddProduct(product, qty, true)
                                                                        setBatchQuantities(prev => {
                                                                            const newState = { ...prev }
                                                                            delete newState[idx]
                                                                            return newState
                                                                        })
                                                                    }
                                                                }}
                                                            >
                                                                Agregar
                                                            </Button>
                                                        </div>
                                                    </div>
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
                </DrawerBody>
            </DrawerContent>
        </Drawer >
    )
}

export default StockReceptionSelectionDrawer
