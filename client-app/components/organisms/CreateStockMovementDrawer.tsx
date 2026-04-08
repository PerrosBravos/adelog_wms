import React, { useState, useEffect } from 'react'
import {
    Drawer,
    DrawerContent,
    DrawerHeader,
    DrawerBody,
    DrawerFooter
} from '@/components/molecules/Drawer'
import { Button, IconButton } from '@/components/atoms/Button'
// Using HeroUI components for inputs/selects inside the drawer to match index.tsx style, 
// OR should I use the molecules/Input / Selector like the reception drawer?
// The user asked to "pass the new drawers", implying consistency with Reception.
// Reception uses `@/components/molecules/Input` and `Selector`.
// However, `index.tsx` was using HeroUI `Select`, `Input`.
// To match "Stock Receptions", I should probably use the molecules if possible, OR keep HeroUI if that's the *new* standard the user likes in the *other* drawer?
// The user said "los drawers nuevos... al igual que lo hicimos en los otros movimientos".
// `CreateStockReceptionDrawer` uses `@/components/molecules/Drawer`.
// It uses `Input` from `@/components/molecules/Input`.
// I will stick to the patterns found in `CreateStockReceptionDrawer` to ensure "al igual".
import Input from '@/components/molecules/Input'
import Selector from '@/components/molecules/Selector'
import { XMarkIcon, PlusIcon, TrashIcon } from '@heroicons/react/24/outline'
import {
    useGetWarehousesQuery,
    useGetStocksLazyQuery,
    useCreateStockMovementMutation,
    StatusEnum,
    ProductTypeEnum,
    SortOrderEnum,
    Stock,
    MovementOperationEnum,
    CreateStockMovementItemsInput
} from '@/graphql/graphql-types'
import { useFieldArray, useForm, Controller, Control } from 'react-hook-form'
import Message from '@/lib/message'
import StockSelectionDrawer from './StockSelectionDrawer'

interface CreateStockMovementDrawerProps {
    isOpen: boolean
    onClose: () => void
    onSuccess: () => void
}

type TCreateStockMovementItem = CreateStockMovementItemsInput & {
    isFullBatch?: boolean
}

type TCreateStockMovementForm = {
    warehouseOriginId: string
    warehouseDestinationId: string
    items: TCreateStockMovementItem[]
}

// Helper Component for Searchable Batch Selection (Reused from index.tsx logic but adapted)
const BatchSearchableSelector = ({ control, name, batches, placeholder, onSelect }: { control: Control<any>, name: string, batches: any[], placeholder: string, onSelect: (batch: any) => void }) => {
    const [searchTerm, setSearchTerm] = useState('')
    const [isOpen, setIsOpen] = useState(false)
    const wrapperRef = React.useRef<HTMLDivElement>(null)

    // Close on click outside
    React.useEffect(() => {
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
            rules={{ required: 'Seleccione un lote' }}
            render={({ field, fieldState: { error } }) => {
                const selectedBatch = batches.find(b => b.id === field.value)
                const displayValue = isOpen ? searchTerm : (selectedBatch ? (selectedBatch.batchBarcode || `ID: ${selectedBatch.id}`) : '')

                return (
                    <div ref={wrapperRef} style={{ position: 'relative', width: '100%' }}>
                        <input
                            type="text"
                            placeholder={placeholder}
                            value={displayValue}
                            onFocus={() => {
                                setIsOpen(true)
                                setSearchTerm('')
                            }}
                            onChange={(e) => {
                                setSearchTerm(e.target.value)
                                setIsOpen(true)
                                if (e.target.value === '') field.onChange(null)
                            }}
                            style={{
                                width: '100%',
                                padding: '8px 12px',
                                borderRadius: '8px',
                                border: error ? '1px solid #ef4444' : '1px solid #d1d5db',
                                fontSize: '0.875rem',
                                outline: 'none',
                                transition: 'all 0.2s',
                                backgroundColor: error ? '#fef2f2' : 'white'
                            }}
                            className="focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
                                {filteredBatches.length > 0 ? filteredBatches.map((batch: any) => (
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
                                            color: field.value === batch.id ? '#1d4ed8' : '#374151',
                                            display: 'flex',
                                            flexDirection: 'column'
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
                        {error && (
                            <span style={{ fontSize: '0.75rem', color: '#ef4444', marginTop: '4px', display: 'block' }}>
                                {error.message}
                            </span>
                        )}
                    </div>
                )
            }}
        />
    )
}

const CreateStockMovementDrawer: React.FC<CreateStockMovementDrawerProps> = ({
    isOpen,
    onClose,
    onSuccess
}) => {
    const [isStockDrawerOpen, setStockDrawerOpen] = useState(false)
    // Local state for selected stocks to look up batch info, similar to index.tsx logic
    const [selectedStocksData, setSelectedStocksData] = useState<Stock[]>([])

    const { control, handleSubmit, formState, watch, reset, setValue } = useForm<TCreateStockMovementForm>({
        mode: 'all',
        defaultValues: {
            items: []
        }
    })
    const { errors } = formState
    const { fields, append, remove, replace } = useFieldArray({
        name: 'items',
        control
    })

    const watchWarehouseOriginId = watch('warehouseOriginId')
    const watchWarehouseDestinationId = watch('warehouseDestinationId')
    const watchItems = watch('items')

    // Queries
    const { data: warehouses, loading: isLoadingWarehouses } = useGetWarehousesQuery({
        variables: {
            paginationInput: { page: 1, rows: 100 }
        },
        fetchPolicy: 'network-only'
    })

    const [getStocks, { data: stocksData, loading: isLoadingStocks, refetch: refecthStocks, variables: variablesStocks }] = useGetStocksLazyQuery({
        fetchPolicy: 'network-only'
    })

    const [createStockMovement, { loading: loadingRefreshStock }] = useCreateStockMovementMutation({
        onCompleted: (data) => {
            if (data.createStockMovement.status === StatusEnum.OK) {
                Message.okMessage('Movimiento de stock creado correctamente')
                handleClose()
                onSuccess()
            } else {
                Message.errorMessage(data.createStockMovement.message)
            }
        },
        onError: (error) => {
            Message.errorMessage(error.message)
        }
    })

    const handleClose = () => {
        reset()
        setSelectedStocksData([])
        onClose()
    }

    const handleOpenChange = (open: boolean) => {
        if (!open) handleClose()
    }

    const onErrorForm = (errors: any) => {
        console.error('Form Errors:', errors)
        Message.errorMessage('Por favor revise los campos con error')
    }

    const onSubmit = (data: TCreateStockMovementForm) => {
        if (data.items.length === 0) {
            Message.errorMessage('Debe agregar al menos un item')
            return
        }
        if (data.items.reduce((acc, item) => acc + item.stockQty, 0) === 0) {
            // Check if any item has 0 qty
            const hasZero = data.items.some(i => i.stockQty <= 0)
            if (hasZero) {
                Message.errorMessage('Todos los items deben tener cantidad mayor a 0')
                return
            }
        }

        const validItems = data.items.map(item => ({
            stockId: item.stockId,
            sku: item.sku,
            stockQty: item.stockQty,
            batchIdOrigin: item.batchIdOrigin,
            batchIdDestination: item.batchIdDestination,
            movementOperation: item.movementOperation,
            barcodeMandatory: item.barcodeMandatory,
            productType: item.productType
        }))

        createStockMovement({
            variables: {
                createStockMovementInput: {
                    warehouseOriginId: data.warehouseOriginId,
                    warehouseDestinationId: data.warehouseDestinationId,
                    items: validItems
                }
            }
        })
    }

    // Modal Logic
    const handleOnOpenStockDrawer = () => {
        if (!watchWarehouseOriginId) {
            Message.errorMessage('Seleccione un almacén de origen')
            return
        }
        getStocks({
            variables: {
                getStockInput: {
                    filter: '',
                    warehouseId: watchWarehouseOriginId,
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
                    warehouseId: watchWarehouseOriginId, // Ensure we filter by selected warehouse
                    page: 1,
                    rows: 10
                }
            }
        })
    }

    const onHandleChangePageModal = (page: number) => {
        refecthStocks({
            getStockInput: {
                ...variablesStocks?.getStockInput,
                page,
                warehouseId: watchWarehouseOriginId
            }
        })
    }

    const onHandleChangeRowsModal = (rows: number) => {
        refecthStocks({
            getStockInput: {
                ...variablesStocks?.getStockInput,
                rows,
                page: 1,
                warehouseId: watchWarehouseOriginId
            }
        })
    }

    const onHandleSortModal = (field: string, order: SortOrderEnum) => {
        // Sort implementation
    }

    const handleAddStock = (stock: Stock, type: 'UNIT' | 'BATCH_FULL' | 'BATCH_PARTIAL' | 'STOCK_BATCH') => {
        const isSelected = selectedStocksData.some(s => s.id === stock.id)
        if (!isSelected) {
            setSelectedStocksData(prev => [...prev, stock])
        }

        let movementOperation = MovementOperationEnum.MOVE_STOCKS
        let stockQty = 0
        let batchIdOrigin = null

        if (type === 'BATCH_FULL' || type === 'STOCK_BATCH') {
            movementOperation = MovementOperationEnum.MOVE_BATCH
            // Auto-select if only 1 batch
            if (stock.batches && stock.batches.length === 1) {
                batchIdOrigin = stock.batches[0].id
                if (type === 'BATCH_FULL') {
                    stockQty = stock.batches[0].stockQty
                }
            }
        }
        if (type === 'UNIT') {
            stockQty = 1
        }

        append({
            stockId: stock.id,
            sku: stock.sku,
            stockQty,
            batchIdOrigin,
            batchIdDestination: null,
            movementOperation,
            barcodeMandatory: stock.barcodeMandatory,
            productType: stock.productType,
            isFullBatch: type === 'BATCH_FULL'
        })
    }

    const handleRemoveStock = (stockId: string) => {
        // Remove from local data
        setSelectedStocksData(prev => prev.filter((item) => item.id !== stockId))

        // Remove from form
        const itemIndexes = watchItems
            .map((item, index) => item.stockId === stockId ? index : -1)
            .filter(index => index !== -1)
            .sort((a, b) => b - a)

        itemIndexes.forEach(index => remove(index))
    }

    // Clear items if warehouse changes
    React.useEffect(() => {
        if (watchItems.length > 0) {
            // If warehouse changes, we should warn or clear. 
            // Logic: If user changes origin, stocks are invalid.
            // We'll just clear for now to match index.tsx logic
            // But we need to detect CHANGE.
            // Rely on the Select's onChange handler in the render.
        }
    }, [watchWarehouseOriginId])

    return (
        <>
            <Drawer isOpen={isOpen} onOpenChange={handleOpenChange} size="2xl">
                <DrawerContent>
                    <DrawerHeader className="border-b border-gray-200" style={{ padding: '1rem 1.5rem', backgroundColor: '#f9fafb' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', width: '100%' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, margin: 0, color: '#111827' }}>Crear Movimiento de Stock</h3>
                                <IconButton
                                    icon={<XMarkIcon style={{ width: '24px', height: '24px' }} />}
                                    onClick={handleClose}
                                    variant="outline"
                                    ariaLabel="Cerrar"
                                />
                            </div>

                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <div style={{ flex: 1 }}>
                                    <label style={{ fontSize: '0.875rem', fontWeight: 600, color: '#4b5563', marginBottom: '0.25rem', display: 'block' }}>Origen</label>
                                    <Selector
                                        control={control}
                                        name="warehouseOriginId"
                                        placeholder="Almacén Origen"
                                        options={(warehouses?.getWarehouses?.data || []).map((warehouse) => ({
                                            value: warehouse.id,
                                            label: warehouse.name
                                        }))}
                                        required
                                        onChange={(val) => {
                                            // Clear items on change
                                            replace([])
                                            setSelectedStocksData([])
                                        }}
                                    />
                                </div>
                                <div style={{ flex: 1 }}>
                                    <label style={{ fontSize: '0.875rem', fontWeight: 600, color: '#4b5563', marginBottom: '0.25rem', display: 'block' }}>Destino</label>
                                    <Selector
                                        control={control}
                                        name="warehouseDestinationId"
                                        placeholder="Almacén Destino"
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
                            {watchWarehouseOriginId && watchWarehouseDestinationId && (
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
                                    >
                                        Agregar Item
                                    </Button>
                                </div>
                            )}

                            <div style={{ flex: 1, overflowY: 'auto', backgroundColor: '#fcfcfc', padding: '0' }}>
                                {!watchWarehouseOriginId || !watchWarehouseDestinationId ? (
                                    <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#9ca3af', flexDirection: 'column', gap: '1rem' }}>
                                        <div style={{ width: '60px', height: '60px', backgroundColor: '#f3f4f6', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                            <span style={{ fontSize: '1.5rem' }}>🚛</span>
                                        </div>
                                        <p>Seleccione almacenes para comenzar</p>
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
                                                <th style={{ textAlign: 'center', padding: '0.75rem 1rem', color: '#6b7280', fontWeight: 600, borderBottom: '1px solid #e5e7eb', width: '60px' }}></th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {fields.map((item, idx) => (
                                                <tr key={item.id} style={{ borderBottom: '1px solid #f3f4f6', backgroundColor: 'white' }}>
                                                    <td style={{ padding: '1rem', color: '#9ca3af', fontWeight: 500, verticalAlign: 'middle' }}>{idx + 1}</td>
                                                    <td style={{ padding: '1rem', verticalAlign: 'middle' }}>
                                                        <span style={{ fontFamily: 'monospace', backgroundColor: '#f3f4f6', padding: '2px 6px', borderRadius: '4px', fontWeight: 600 }}>{item.sku}</span>
                                                    </td>
                                                    <td style={{ padding: '1rem', verticalAlign: 'middle' }}>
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
                                                    </td>
                                                    <td style={{ padding: '1rem', verticalAlign: 'middle' }}>
                                                        {item.movementOperation === MovementOperationEnum.MOVE_BATCH ? (
                                                            <BatchSearchableSelector
                                                                control={control}
                                                                name={`items.${idx}.batchIdOrigin`}
                                                                batches={(selectedStocksData).filter((itemStock) => itemStock.id === item.stockId)[0]?.batches || []}
                                                                placeholder="Escanear o buscar lote..."
                                                                onSelect={(batch) => {
                                                                    // Auto-set qty to batch qty when selecting a full batch?
                                                                    // Previous logic: `setValue('items.${idx}.stockQty', batch.stockQty)`
                                                                    // We need setValue here.
                                                                    setValue(`items.${idx}.stockQty`, batch.stockQty)
                                                                }}
                                                            />
                                                        ) : (
                                                            <span style={{ color: '#9ca3af', fontSize: '0.875rem' }}>-</span>
                                                        )}
                                                    </td>
                                                    <td style={{ padding: '1rem', verticalAlign: 'middle' }}>
                                                        {item.isFullBatch ? (
                                                            <div style={{ textAlign: 'center', fontWeight: 700 }}>{watchItems[idx]?.stockQty}</div>
                                                        ) : (
                                                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                                                <Input
                                                                    control={control}
                                                                    name={`items.${idx}.stockQty`}
                                                                    type="number"
                                                                    placeholder="0"
                                                                    style={{ textAlign: 'center', margin: 0, minWidth: '80px' }}
                                                                    onChange={(e: any) => {
                                                                        const val = Number(e.target.value)
                                                                        let maxQty = 0
                                                                        const stock = selectedStocksData.find(s => s.id === item.stockId)
                                                                        if (item.movementOperation === MovementOperationEnum.MOVE_BATCH) {
                                                                            const batch = stock?.batches.find(b => b.id === watchItems[idx]?.batchIdOrigin)
                                                                            maxQty = batch?.stockQty || 0
                                                                        } else {
                                                                            maxQty = stock?.qty || 0
                                                                        }

                                                                        // Strict clamp: if user types > max, revert immediately
                                                                        if (val > maxQty) {
                                                                            // We need to use setValue to update the form state
                                                                            // But standard input onChange might fight with React Hook Form's Controller.
                                                                            // However, since we are clamping, it should be fine.
                                                                            setValue(`items.${idx}.stockQty`, maxQty)
                                                                        }
                                                                    }}
                                                                    rules={{
                                                                        required: true,
                                                                        min: 0.01,
                                                                        validate: (value) => {
                                                                            let maxQty = 0
                                                                            const stock = selectedStocksData.find(s => s.id === item.stockId)
                                                                            if (item.movementOperation === MovementOperationEnum.MOVE_BATCH) {
                                                                                const batch = stock?.batches.find(b => b.id === watchItems[idx]?.batchIdOrigin)
                                                                                maxQty = batch?.stockQty || 0
                                                                            } else {
                                                                                maxQty = stock?.qty || 0
                                                                            }
                                                                            return Number(value) <= maxQty || `Máx: ${maxQty}`
                                                                        }
                                                                    }}
                                                                />
                                                                {/* Show available stock */}
                                                                {(() => {
                                                                    let maxQty = 0
                                                                    const stock = selectedStocksData.find(s => s.id === item.stockId)
                                                                    if (item.movementOperation === MovementOperationEnum.MOVE_BATCH) {
                                                                        const batch = stock?.batches.find(b => b.id === watchItems[idx]?.batchIdOrigin)
                                                                        maxQty = batch?.stockQty || 0
                                                                    } else {
                                                                        maxQty = stock?.qty || 0
                                                                    }

                                                                    if (maxQty > 0) {
                                                                        return (
                                                                            <span style={{ fontSize: '0.75rem', color: '#6b7280', marginTop: '4px' }}>
                                                                                Max: {maxQty}
                                                                            </span>
                                                                        )
                                                                    }
                                                                    return null
                                                                })()}
                                                            </div>
                                                        )}
                                                    </td>
                                                    <td style={{ padding: '1rem', textAlign: 'center', verticalAlign: 'middle' }}>
                                                        <IconButton
                                                            icon={<TrashIcon style={{ width: '18px', height: '18px' }} />}
                                                            variant="danger"
                                                            size="sm"
                                                            // @ts-ignore
                                                            style={{ border: 'none', backgroundColor: '#fee2e2', color: '#ef4444' }}
                                                            onClick={() => remove(idx)}
                                                            ariaLabel="Eliminar"
                                                        />
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                )}
                            </div>

                            <div className="form-actions" style={{ padding: '1.5rem', borderTop: '1px solid #e5e7eb', backgroundColor: 'white' }}>
                                <Button type="button" variant="outline" onClick={handleClose}>
                                    Cancelar
                                </Button>
                                <Button
                                    variant="primary"
                                    type="button"
                                    onClick={handleSubmit(onSubmit, onErrorForm)}
                                    isLoading={loadingRefreshStock}
                                >
                                    Crear Movimiento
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

export default CreateStockMovementDrawer
