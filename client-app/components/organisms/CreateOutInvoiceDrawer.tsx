import React, { useState, useEffect } from 'react'
import {
    Drawer,
    DrawerContent,
    DrawerHeader,
    DrawerBody
} from '@/components/molecules/Drawer'
import { Button, IconButton } from '@/components/atoms/Button'
import Input from '@/components/molecules/Input'
import Selector from '@/components/molecules/Selector'
import { XMarkIcon, PlusIcon, TrashIcon } from '@heroicons/react/24/outline'
import {
    useGetWarehousesQuery,
    useGetStocksLazyQuery,
    useCreateOutInvoiceMutation,
    StatusEnum,
    ItemOutInvoiceInput,
    ProductTypeEnum,
    OutInvoiceMovementTypeEnum,
    SortOrderEnum,
    Stock
} from '@/graphql/graphql-types'
import { useFieldArray, useForm } from 'react-hook-form'
import Message from '@/lib/message'
import StockSelectionDrawer from './StockSelectionDrawer'
import { Control, Controller } from 'react-hook-form'
import { Batch } from '@/graphql/graphql-types'

const BatchSearchableSelector = ({ control, name, batches, placeholder, onSelect }: { control: Control<any>, name: string, batches: Batch[], placeholder: string, onSelect: (batch: Batch) => void }) => {
    const [searchTerm, setSearchTerm] = useState('')
    const [isOpen, setIsOpen] = useState(false)
    const wrapperRef = React.useRef<HTMLDivElement>(null)

    // Close on click outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
                setIsOpen(false)
            }
        }
        document.addEventListener("mousedown", handleClickOutside)
        return () => document.removeEventListener("mousedown", handleClickOutside)
    }, [wrapperRef])

    const filteredBatches = batches.filter(batch => {
        const search = searchTerm.toLowerCase()
        return (batch.batchBarcode || '').toLowerCase().includes(search) ||
            batch.id.toLowerCase().includes(search)
    })

    return (
        <Controller
            control={control}
            name={name}
            rules={{ required: true }}
            render={({ field }) => {
                // If value exists, find label to show if not searching
                const selectedBatch = batches.find(b => b.id === field.value)
                const displayValue = isOpen ? searchTerm : (selectedBatch ? (selectedBatch.batchBarcode || selectedBatch.id) : '')

                return (
                    <div ref={wrapperRef} style={{ position: 'relative', width: '100%' }}>
                        <input
                            type="text"
                            placeholder={placeholder}
                            value={displayValue}
                            onFocus={() => {
                                setIsOpen(true)
                                setSearchTerm('') // Reset search on focus to show all or allow typing? Strategy: If value exists, maybe clear it? For now, standard behavior.
                            }}
                            onChange={(e) => {
                                setSearchTerm(e.target.value)
                                setIsOpen(true)
                                // If user clears input, clear value?
                                if (e.target.value === '') field.onChange(null)
                            }}
                            className="form-input" // Assuming this class exists or use inline style
                            style={{
                                width: '100%',
                                padding: '8px 12px',
                                borderRadius: '6px',
                                border: '1px solid #d1d5db',
                                fontSize: '0.875rem'
                            }}
                        />
                        {isOpen && (
                            <ul style={{
                                position: 'absolute',
                                top: '100%',
                                left: 0,
                                width: '100%',
                                maxHeight: '200px',
                                overflowY: 'auto',
                                backgroundColor: 'white',
                                border: '1px solid #e5e7eb',
                                borderRadius: '6px',
                                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                                zIndex: 50,
                                marginTop: '4px',
                                listStyle: 'none',
                                padding: 0
                            }}>
                                {filteredBatches.length > 0 ? filteredBatches.map(batch => (
                                    <li
                                        key={batch.id}
                                        onClick={() => {
                                            field.onChange(batch.id)
                                            onSelect(batch)
                                            setIsOpen(false)
                                            setSearchTerm(batch.batchBarcode || batch.id)
                                        }}
                                        style={{
                                            padding: '8px 12px',
                                            cursor: 'pointer',
                                            fontSize: '0.875rem',
                                            borderBottom: '1px solid #f3f4f6',
                                            backgroundColor: field.value === batch.id ? '#eff6ff' : 'white',
                                            color: field.value === batch.id ? '#1d4ed8' : '#374151'
                                        }}
                                        onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#f9fafb')}
                                        onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = field.value === batch.id ? '#eff6ff' : 'white')}
                                    >
                                        <div style={{ fontWeight: 600 }}>{batch.batchBarcode || 'Sin Código'}</div>
                                        <div style={{ fontSize: '0.75rem', color: '#6b7280' }}>ID: {batch.id} • Stock: {batch.stockQty}</div>
                                    </li>
                                )) : (
                                    <li style={{ padding: '8px 12px', color: '#9ca3af', fontSize: '0.875rem' }}>No encontrado</li>
                                )}
                            </ul>
                        )}
                    </div>
                )
            }}
        />
    )
}

interface CreateOutInvoiceDrawerProps {
    isOpen: boolean
    onClose: () => void
    onSuccess: () => void
}

type TCreateOutInvoiceForm = {
    warehouseId: string
    items: ItemOutInvoiceInput[]
}

const CreateOutInvoiceDrawer: React.FC<CreateOutInvoiceDrawerProps> = ({
    isOpen,
    onClose,
    onSuccess
}) => {
    const [isStockDrawerOpen, setStockDrawerOpen] = useState(false)
    const { control, handleSubmit, formState, watch, reset, setValue } = useForm<TCreateOutInvoiceForm>({ mode: 'all' })
    const { errors } = formState
    const { fields, append, remove } = useFieldArray({
        name: 'items',
        control
    })
    const [selectedStocks, setSelectedStock] = useState<Omit<Stock, 'productInfo'>[]>([])

    const watchWarehouseId = watch('warehouseId', '')
    const watchItems = watch('items', [])

    // Reset items when warehouse changes
    useEffect(() => {
        if (watchWarehouseId) {
            setValue('items', [])
            setSelectedStock([])
        }
    }, [watchWarehouseId, setValue])

    // Queries
    const { data: warehouses, loading: isLoadingWarehouses } = useGetWarehousesQuery({
        variables: {
            paginationInput: { page: 1, rows: 100 }
        }
    })

    const [getStocks, { data: stocksData, loading: isLoadingStocks, refetch: refecthStocks, variables: variablesStocks }] = useGetStocksLazyQuery({
        fetchPolicy: 'network-only'
    })

    const [createOutInvoiceMutation, { loading: loadingRefreshStock }] = useCreateOutInvoiceMutation({
        fetchPolicy: 'network-only',
        onCompleted(data) {
            const res = data.createOutInvoice
            if (res.status === StatusEnum.OK) {
                Message.okMessage('Documento de salida creado correctamente')
                reset()
                onSuccess()
                handleClose()
            } else {
                Message.errorMessage(res.message)
            }
        },
        onError(error) {
            console.error('Error creating out invoice:', error)
            Message.errorMessage('Error al crear documento de salida')
        }
    })

    const handleClose = () => {
        reset()
        onClose()
    }

    const handleOpenChange = (open: boolean) => {
        if (!open) {
            handleClose()
        }
    }

    const onErrorForm = (errors: any) => {
        console.error('Form Validation Errors:', errors)
        Message.errorMessage('Por favor revise los campos con error')
    }

    const onSubmit = async (data: TCreateOutInvoiceForm) => {
        if (data.items.length === 0) {
            Message.errorMessage('Debe agregar al menos un producto al documento de salida')
            return
        }

        // Clean items payload
        const cleanItems = data.items.map(item => ({
            stockId: item.stockId,
            sku: item.sku,
            stockQty: Number(item.stockQty), // Ensure number
            movementType: item.movementType,
            barcodeMandatory: item.barcodeMandatory,
            productType: item.productType,
            stockBarcodes: item.stockBarcodes || [],
            batchId: item.batchId
        }))

        await createOutInvoiceMutation({
            variables: {
                createOutInvoiceInput: {
                    items: cleanItems,
                    warehouseId: data.warehouseId
                }
            }
        })
    }

    // Modal Stocks Logic
    const handleOnOpenStockDrawer = () => {
        if (!watchWarehouseId) return
        getStocks({
            variables: {
                getStockInput: {
                    filter: '',
                    warehouseId: watchWarehouseId,
                    page: 1,
                    rows: 10
                }
            }
        })
        setStockDrawerOpen(true)
    }

    const onHandleSearchStocks = (filter: string) => {
        getStocks({
            variables: {
                getStockInput: {
                    filter,
                    warehouseId: watchWarehouseId,
                    page: 1,
                    rows: 10
                }
            }
        })
    }

    const onHandleChangeRowsModal = (rows: number) => {
        refecthStocks({
            getStockInput: {
                ...variablesStocks?.getStockInput,
                rows,
                page: 1,
                warehouseId: watchWarehouseId
            }
        })
    }

    const onHandleChangePageModal = (page: number) => {
        refecthStocks({
            getStockInput: {
                ...variablesStocks?.getStockInput,
                page,
                warehouseId: watchWarehouseId
            }
        })
    }

    const onHandleSortModal = (sortBy: string, sortOrder: SortOrderEnum) => {
        if (!variablesStocks?.getStockInput) return
        refecthStocks({
            getStockInput: {
                ...variablesStocks?.getStockInput,
                sortBy,
                sortOrder,
                warehouseId: watchWarehouseId
            }
        })
    }

    const handleAddStock = (stock: Stock, type: 'UNIT' | 'BATCH_FULL' | 'BATCH_PARTIAL' | 'STOCK_BATCH') => {
        setSelectedStock(prev => [...prev, stock])

        let mType = OutInvoiceMovementTypeEnum.OUT_STOCK
        let batchId: string | null = null

        if (type === 'BATCH_FULL') mType = OutInvoiceMovementTypeEnum.OUT_BATCH
        if (type === 'STOCK_BATCH') mType = OutInvoiceMovementTypeEnum.OUT_STOCK_BATCH

        append({
            stockId: stock.id,
            sku: stock.sku,
            stockQty: type === 'UNIT' ? 1 : 0,
            movementType: mType,
            barcodeMandatory: stock.barcodeMandatory,
            productType: stock.productType,
            stockBarcodes: [],
            batchId
        })
    }

    const handleRemoveStock = (stockId: string) => {
        setSelectedStock(prev => prev.filter((item) => item.id !== stockId))
        const itemIndexes = watchItems
            .map((item, index) => item.stockId === stockId ? index : -1)
            .filter(index => index !== -1)
            .sort((a, b) => b - a)

        itemIndexes.forEach(index => remove(index))
    }

    const handleDebugSubmit = (e: React.MouseEvent) => {
        console.log('Botón Crear Clicked')
        console.log('Estado:', {
            hasWarehouseError: !!errors.warehouseId,
            warehouseError: errors.warehouseId,
            itemsLength: watchItems.length,
            isLoading: loadingRefreshStock,
            isValid: formState.isValid,
            errors: formState.errors
        })
        handleSubmit(onSubmit, onErrorForm)(e)
    }

    return (
        <>
            <Drawer isOpen={isOpen} onOpenChange={handleOpenChange} size="2xl">
                <DrawerContent>
                    <DrawerHeader className="border-b border-gray-200" style={{ padding: '1rem 1.5rem', backgroundColor: '#f9fafb' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', width: '100%' }}>
                            {/* Title Row */}
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div>
                                    <h3 style={{ fontSize: '1.25rem', fontWeight: 700, margin: 0, color: '#111827' }}>Nuevo Documento de Salida</h3>
                                </div>
                                <IconButton
                                    icon={<XMarkIcon style={{ width: '24px', height: '24px' }} />}
                                    onClick={handleClose}
                                    variant="outline"
                                    ariaLabel="Cerrar"
                                />
                            </div>

                            {/* Compact Warehouse Selector */}
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '1rem',
                                backgroundColor: 'white',
                                padding: '0.75rem',
                                borderRadius: '8px',
                                border: '1px solid #e5e7eb',
                                width: '100%'
                            }}>
                                <label style={{ fontSize: '0.875rem', fontWeight: 600, color: '#4b5563', whiteSpace: 'nowrap' }}>
                                    Almacén de Origen:
                                </label>
                                <div style={{ flex: 1 }}>
                                    <Selector
                                        control={control}
                                        name="warehouseId"
                                        placeholder="Seleccione un almacén..."
                                        options={(warehouses?.getWarehouses?.data || []).map((warehouse) => ({
                                            value: warehouse.id,
                                            label: warehouse.name
                                        }))}
                                        required
                                    />
                                </div>
                            </div>
                        </div>
                    </DrawerHeader>

                    <DrawerBody style={{ padding: 0, display: 'flex', flexDirection: 'column', height: '100%' }}>
                        <form onSubmit={(e) => e.preventDefault()} style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>

                            {/* Products Toolbar */}
                            {watchWarehouseId && (
                                <div style={{
                                    padding: '0.75rem 1.5rem',
                                    borderBottom: '1px solid #e5e7eb',
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    backgroundColor: 'white'
                                }}>
                                    <h4 style={{ fontSize: '0.875rem', fontWeight: 700, color: '#374151', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                        Productos ({fields.length})
                                    </h4>
                                    <Button
                                        type="button"
                                        onClick={handleOnOpenStockDrawer}
                                        variant="primary"
                                        size="sm"
                                        icon={<PlusIcon style={{ width: '16px' }} />}
                                        style={{ fontSize: '0.875rem' }}
                                    >
                                        Agregar Item
                                    </Button>
                                </div>
                            )}

                            {/* Products Table Area */}
                            <div style={{ flex: 1, overflowY: 'auto', backgroundColor: '#fcfcfc', padding: '0' }}>
                                {!watchWarehouseId ? (
                                    <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#9ca3af', flexDirection: 'column', gap: '1rem' }}>
                                        <div style={{ width: '60px', height: '60px', backgroundColor: '#f3f4f6', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                            <span style={{ fontSize: '1.5rem' }}>🏪</span>
                                        </div>
                                        <p>Seleccione un almacén para comenzar</p>
                                    </div>
                                ) : fields.length === 0 ? (
                                    <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#9ca3af', flexDirection: 'column', gap: '1rem' }}>
                                        <div style={{ width: '60px', height: '60px', backgroundColor: '#eff6ff', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#3b82f6' }}>
                                            <PlusIcon style={{ width: '32px' }} />
                                        </div>
                                        <p>No ha seleccionado productos</p>
                                    </div>
                                ) : (
                                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
                                        <thead style={{ position: 'sticky', top: 0, backgroundColor: '#f9fafb', zIndex: 10, boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }}>
                                            <tr>
                                                <th style={{ textAlign: 'left', padding: '0.75rem 1rem', color: '#6b7280', fontWeight: 600, borderBottom: '1px solid #e5e7eb', width: '50px' }}>#</th>
                                                <th style={{ textAlign: 'left', padding: '0.75rem 1rem', color: '#6b7280', fontWeight: 600, borderBottom: '1px solid #e5e7eb' }}>Producto / SKU</th>
                                                <th style={{ textAlign: 'left', padding: '0.75rem 1rem', color: '#6b7280', fontWeight: 600, borderBottom: '1px solid #e5e7eb', width: '150px' }}>Tipo</th>
                                                <th style={{ textAlign: 'left', padding: '0.75rem 1rem', color: '#6b7280', fontWeight: 600, borderBottom: '1px solid #e5e7eb', width: '250px' }}>Configuración</th>
                                                <th style={{ textAlign: 'center', padding: '0.75rem 1rem', color: '#6b7280', fontWeight: 600, borderBottom: '1px solid #e5e7eb', width: '120px' }}>Cantidad</th>
                                                <th style={{ textAlign: 'center', padding: '0.75rem 1rem', color: '#6b7280', fontWeight: 600, borderBottom: '1px solid #e5e7eb', width: '80px' }}></th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {fields.map((item, idx) => (
                                                <tr key={item.id} style={{ borderBottom: '1px solid #f3f4f6', backgroundColor: 'white' }}>
                                                    <td style={{ padding: '1rem', color: '#9ca3af', fontWeight: 500 }}>{idx + 1}</td>
                                                    <td style={{ padding: '1rem' }}>
                                                        <div style={{ fontWeight: 700, color: '#111827' }}>
                                                            {/* We should ideally find the name from selectedStocks, but we only store SKU here usually */}
                                                            {/* Let's use SKU for now as per design */}
                                                            <span style={{ fontFamily: 'monospace', backgroundColor: '#f3f4f6', padding: '2px 6px', borderRadius: '4px' }}>{item.sku}</span>
                                                        </div>
                                                    </td>
                                                    <td style={{ padding: '1rem' }}>
                                                        <span style={{
                                                            display: 'inline-block',
                                                            padding: '2px 8px',
                                                            borderRadius: '12px',
                                                            fontSize: '0.75rem',
                                                            fontWeight: 600,
                                                            backgroundColor: item.productType === ProductTypeEnum.UNIT ? '#e0f2fe' : '#fef3c7',
                                                            color: item.productType === ProductTypeEnum.UNIT ? '#0369a1' : '#b45309'
                                                        }}>
                                                            {item.productType === ProductTypeEnum.UNIT ? 'Unidad' : 'Lote'}
                                                        </span>
                                                        {item.movementType === OutInvoiceMovementTypeEnum.OUT_BATCH && (
                                                            <span style={{ marginLeft: '0.5rem', backgroundColor: '#dcfce7', color: '#166534', fontSize: '0.75rem', fontWeight: 700, padding: '2px 8px', borderRadius: '12px' }}>Full</span>
                                                        )}
                                                    </td>
                                                    <td style={{ padding: '1rem' }}>
                                                        {(item.movementType === OutInvoiceMovementTypeEnum.OUT_BATCH || item.movementType === OutInvoiceMovementTypeEnum.OUT_STOCK_BATCH) ? (
                                                            <BatchSearchableSelector
                                                                control={control}
                                                                name={`items.${idx}.batchId`}
                                                                batches={selectedStocks.find(s => s.id === item.stockId)?.batches || []}
                                                                placeholder="Escanear o buscar lote..."
                                                                onSelect={(batch) => {
                                                                    if (item.movementType === OutInvoiceMovementTypeEnum.OUT_BATCH) {
                                                                        setValue(`items.${idx}.stockQty`, batch.stockQty)
                                                                    }
                                                                }}
                                                            />
                                                        ) : (
                                                            <span style={{ color: '#9ca3af', fontSize: '0.875rem' }}>-</span>
                                                        )}
                                                    </td>
                                                    <td style={{ padding: '1rem' }}>
                                                        {item.movementType === OutInvoiceMovementTypeEnum.OUT_BATCH ? (
                                                            <div style={{ textAlign: 'center', fontWeight: 700 }}>{watchItems[idx]?.stockQty}</div>
                                                        ) : (
                                                            <Input
                                                                control={control}
                                                                name={`items.${idx}.stockQty`}
                                                                type="number"
                                                                valueAs="number"
                                                                placeholder="0"
                                                                style={{ textAlign: 'center', margin: 0, padding: '0.5rem', width: '80px', marginInline: 'auto' }}
                                                                rules={{
                                                                    required: true,
                                                                    min: 1,
                                                                    max: (() => {
                                                                        const batchId = watchItems[idx]?.batchId
                                                                        const stock = selectedStocks.find(s => s.id === item.stockId)
                                                                        if (item.movementType === OutInvoiceMovementTypeEnum.OUT_STOCK_BATCH) {
                                                                            return stock?.batches.find(b => b.id === batchId)?.stockQty || 0
                                                                        }
                                                                        return stock?.qty || 0
                                                                    })()
                                                                }}
                                                            />
                                                        )}
                                                        {formState.errors.items?.[idx]?.stockQty && (
                                                            <div style={{ color: '#dc2626', fontSize: '0.7rem', marginTop: '4px', textAlign: 'center' }}>Error</div>
                                                        )}
                                                    </td>
                                                    <td style={{ padding: '1rem', textAlign: 'center' }}>
                                                        <IconButton
                                                            icon={<TrashIcon style={{ width: '18px', height: '18px' }} />}
                                                            variant="danger" // Or check if danger variant exists, assuming yes or fallback
                                                            size="sm"
                                                            // @ts-ignore
                                                            style={{ border: '1px solid #fee2e2', backgroundColor: '#fff', color: '#ef4444' }}
                                                            onClick={() => {
                                                                const stockId = watchItems[idx]?.stockId
                                                                if (stockId) {
                                                                    handleRemoveStock(stockId)
                                                                } else {
                                                                    remove(idx)
                                                                }
                                                            }}
                                                            ariaLabel="Eliminar"
                                                        />
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                )}
                            </div>

                            {/* Footer Actions */}
                            <div className="form-actions" style={{ padding: '1.5rem', borderTop: '1px solid #e5e7eb', backgroundColor: '#white' }}>
                                <Button type="button" variant="outline" onClick={handleClose}>
                                    Cancelar
                                </Button>
                                <Button
                                    variant="primary"
                                    type="button"
                                    onClick={handleDebugSubmit}
                                    isLoading={loadingRefreshStock}
                                >
                                    Crear Documento
                                </Button>
                            </div>
                        </form>
                    </DrawerBody>
                </DrawerContent>
            </Drawer>

            <StockSelectionDrawer
                isOpen={isStockDrawerOpen}
                onClose={() => setStockDrawerOpen(false)}
                isLoading={isLoadingStocks}
                stocks={(stocksData?.getStocks.data || []) as unknown as Stock[]}
                totalRecords={stocksData?.getStocks.totalRecords || 0}
                currentPage={stocksData?.getStocks.currentPage || 1}
                totalPages={stocksData?.getStocks.totalPages || 0}
                onSearch={onHandleSearchStocks}
                onChangePage={onHandleChangePageModal}
                onChangeRows={onHandleChangeRowsModal}
                onSort={onHandleSortModal}
                selectedStockIds={watchItems.map(item => item.stockId)}
                onAddStock={handleAddStock}
                onRemoveStock={handleRemoveStock}
            />
        </>
    )
}

export default CreateOutInvoiceDrawer
