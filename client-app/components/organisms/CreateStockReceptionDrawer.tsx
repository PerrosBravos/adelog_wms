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
    useGetProductsLazyQuery,
    useCreateStockReceptionMutation,
    StatusEnum,
    ProductTypeEnum,
    SortOrderEnum,
    Product
} from '@/graphql/graphql-types'
import { useFieldArray, useForm, Controller } from 'react-hook-form'
import Message from '@/lib/message'
import StockReceptionSelectionDrawer from './StockReceptionSelectionDrawer'

interface CreateStockReceptionDrawerProps {
    isOpen: boolean
    onClose: () => void
    onSuccess: () => void
}

type TItemStockReceptionLocal = {
    stockId?: string
    productId?: string
    sku: string
    stockQty: number
    stockBarcodes: string[]
    batchBarcode: string | null
    isReadyToAddedProcess: boolean
    height: number | null
    length: number | null
    weight: number | null
    width: number | null
    productType: ProductTypeEnum
}

type TCreateStockReceptionForm = {
    warehouseId: string
    items: TItemStockReceptionLocal[]
}

const CreateStockReceptionDrawer: React.FC<CreateStockReceptionDrawerProps> = ({
    isOpen,
    onClose,
    onSuccess
}) => {
    const [isStockDrawerOpen, setStockDrawerOpen] = useState(false)
    const { control, handleSubmit, formState, watch, reset, setValue } = useForm<TCreateStockReceptionForm>({ mode: 'all' })
    const { errors } = formState
    const { fields, append, remove } = useFieldArray({
        name: 'items',
        control
    })

    const watchWarehouseId = watch('warehouseId', '')
    const watchItems = watch('items', [])



    // Queries
    const { data: warehouses, loading: isLoadingWarehouses } = useGetWarehousesQuery({
        variables: {
            paginationInput: { page: 1, rows: 100 }
        }
    })

    const [getProducts, { data: productsData, loading: isLoadingProducts, refetch: refetchProducts, variables: variablesProducts }] = useGetProductsLazyQuery({
        fetchPolicy: 'network-only'
    })

    const [createStockReceptionMutation, { loading: loadingRefreshStock }] = useCreateStockReceptionMutation({
        fetchPolicy: 'network-only',
        onCompleted(data) {
            const res = data.createStockReception
            if (res.status === StatusEnum.OK) {
                Message.okMessage('Recepción de stock creada correctamente')
                reset()
                onSuccess()
                handleClose()
            } else {
                Message.errorMessage(res.message)
            }
        },
        onError(error) {
            console.error('Error creating stock reception:', error)
            Message.errorMessage('Error al crear recepción de stock')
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

    const onSubmit = async (data: TCreateStockReceptionForm) => {
        if (data.items.length === 0) {
            Message.errorMessage('Debe agregar al menos un producto')
            return
        }

        // The mutation expects items without 'id' (managed by backend) but our local type matches structure
        // We clean up and ensure types are correct
        const cleanItems = data.items.map(item => ({
            stockId: item.stockId,
            productId: item.productId,
            sku: item.sku,
            stockQty: Number(item.stockQty),
            stockBarcodes: [],
            batchBarcode: null,
            isReadyToAddedProcess: false,
            height: item.height ? Number(item.height) : null,
            length: item.length ? Number(item.length) : null,
            weight: item.weight ? Number(item.weight) : null,
            width: item.width ? Number(item.width) : null,
            productType: item.productType
        }))

        await createStockReceptionMutation({
            variables: {
                createStockReceptionInput: {
                    items: cleanItems as any,
                    warehouseId: data.warehouseId
                }
            }
        })
    }

    // Modal Stocks Logic
    const handleOnOpenStockDrawer = () => {
        // Removed check !watchWarehouseId because logical change allows global.
        getProducts({
            variables: {
                paginationInput: {
                    filter: '',
                    page: 1,
                    rows: 10
                }
            }
        })
        setStockDrawerOpen(true)
    }

    const onHandleSearchProducts = (filter: string) => {
        getProducts({
            variables: {
                paginationInput: {
                    filter,
                    page: 1,
                    rows: 10
                }
            }
        })
    }

    const onHandleChangeRowsModal = (rows: number) => {
        refetchProducts({
            paginationInput: {
                ...variablesProducts?.paginationInput,
                rows,
                page: 1
            }
        })
    }

    const onHandleChangePageModal = (page: number) => {
        refetchProducts({
            paginationInput: {
                ...variablesProducts?.paginationInput,
                page
            }
        })
    }

    const onHandleSortModal = (sortBy: string, sortOrder: SortOrderEnum) => {
        if (!variablesProducts?.paginationInput) return
        refetchProducts({
            paginationInput: {
                ...variablesProducts?.paginationInput,
                sortBy,
                sortOrder
            }
        })
    }

    const handleAddProduct = (product: Product, qty: number, isBatch: boolean) => {
        if (isBatch) {
            append({
                productId: product.id,
                sku: product.code,
                stockQty: qty, // Quantity represents units per batch
                stockBarcodes: [''], // Initialize with empty string for Unit Barcode input (Optional for Batch)
                batchBarcode: '', // Initialize empty for Lot Barcode
                isReadyToAddedProcess: false,
                height: product.defaultBatchHeight || null,
                length: product.defaultBatchLength || null,
                weight: product.defaultBatchWeight || null,
                width: product.defaultBatchWidth || null,
                productType: product.productType
            })
        } else {
            append({
                productId: product.id,
                sku: product.code,
                stockQty: 1,
                stockBarcodes: [''], // Initialize with empty string for Unit Barcode input (Mandatory for Unit)
                batchBarcode: null,
                isReadyToAddedProcess: false,
                height: product.height || null, // Capture product dimensions if available
                length: product.length || null,
                weight: product.weight || null,
                width: product.width || null,
                productType: product.productType
            })
        }
    }

    const handleRemoveStock = (itemIdRaw: string, isBatch: boolean) => {
        // Note: Logic depended on stockId. Now we have stockId OR productId.
        // But remove uses logic 'item.stockId === stockId'. 
        // If the item doesn't have stockId yet (only productId), this breaks.
        // The selection drawer passes `product.id` as `stockId` in the callback props?
        // StockReceptionSelectionDrawer calls `onRemoveProduct(product.id, ...)`
        // So `itemIdRaw` here is actually `productId`.
        // We need to check if item.productId === itemIdRaw OR item.stockId === itemIdRaw.

        const targetId = itemIdRaw;

        if (isBatch) {
            const indexes = watchItems.map((item, i) => (item.stockId === targetId || item.productId === targetId) ? i : -1).filter(i => i !== -1)
            remove(indexes)
        } else {
            const index = watchItems.findIndex(item => item.stockId === targetId || item.productId === targetId)
            if (index !== -1) remove(index)
        }
    }

    return (
        <>
            <Drawer isOpen={isOpen} onOpenChange={handleOpenChange} size="2xl">
                <DrawerContent>
                    <DrawerHeader className="border-b border-gray-200" style={{ padding: '1rem 1.5rem', backgroundColor: '#f9fafb' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', width: '100%' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div>
                                    <h3 style={{ fontSize: '1.25rem', fontWeight: 700, margin: 0, color: '#111827' }}>Crear Recepción de Stock</h3>
                                </div>
                                <IconButton
                                    icon={<XMarkIcon style={{ width: '24px', height: '24px' }} />}
                                    onClick={handleClose}
                                    variant="outline"
                                    ariaLabel="Cerrar"
                                />
                            </div>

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
                                    Almacén de Destino:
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
                                        Agregar Stock
                                    </Button>
                                </div>
                            )}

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
                                                <th style={{ textAlign: 'left', padding: '0.75rem 1rem', color: '#6b7280', fontWeight: 600, borderBottom: '1px solid #e5e7eb' }}>Sku</th>
                                                <th style={{ textAlign: 'left', padding: '0.75rem 1rem', color: '#6b7280', fontWeight: 600, borderBottom: '1px solid #e5e7eb', width: '220px' }}>Códigos</th>
                                                <th style={{ textAlign: 'center', padding: '0.75rem 1rem', color: '#6b7280', fontWeight: 600, borderBottom: '1px solid #e5e7eb', width: '100px' }}>Cant.</th>
                                                <th style={{ textAlign: 'left', padding: '0.75rem 1rem', color: '#6b7280', fontWeight: 600, borderBottom: '1px solid #e5e7eb' }}>Dimensiones</th>
                                                <th style={{ textAlign: 'center', padding: '0.75rem 1rem', color: '#6b7280', fontWeight: 600, borderBottom: '1px solid #e5e7eb', width: '60px' }}></th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {fields.map((item, idx) => (
                                                <tr key={item.id} style={{ borderBottom: '1px solid #f3f4f6', backgroundColor: 'white' }}>
                                                    <td style={{ padding: '1rem', color: '#9ca3af', fontWeight: 500 }}>{idx + 1}</td>
                                                    <td style={{ padding: '1rem' }}>
                                                        <span style={{ fontFamily: 'monospace', backgroundColor: '#f3f4f6', padding: '2px 6px', borderRadius: '4px', fontWeight: 600 }}>{item.sku}</span>
                                                        <div style={{ fontSize: '0.75rem', color: '#6b7280', marginTop: '4px' }}>
                                                            {item.productType === ProductTypeEnum.UNIT ? 'Unidad' : 'Lote'}
                                                        </div>
                                                    </td>
                                                    <td style={{ padding: '1rem' }}>
                                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                                            {/* Unit Barcode (Mandatory for UNIT, Optional for BATCH) */}
                                                            <Input
                                                                control={control}
                                                                name={`items.${idx}.stockBarcodes.0`}
                                                                placeholder="Cod. Unitario (EAN)"
                                                                rules={{ required: item.productType === ProductTypeEnum.UNIT }}
                                                                style={{ fontSize: '0.8rem', padding: '6px 8px' }}
                                                            />

                                                            {/* Lot Barcode (Only for BATCH) */}
                                                            {item.productType === ProductTypeEnum.BATCH && (
                                                                <Input
                                                                    control={control}
                                                                    name={`items.${idx}.batchBarcode`}
                                                                    placeholder="Cod. Lote"
                                                                    rules={{ required: true }}
                                                                    style={{ fontSize: '0.8rem', padding: '6px 8px', borderColor: '#d1d5db' }}
                                                                />
                                                            )}
                                                        </div>
                                                    </td>
                                                    <td style={{ padding: '1rem', textAlign: 'center' }}>
                                                        <Input
                                                            control={control}
                                                            name={`items.${idx}.stockQty`}
                                                            type="number"
                                                            valueAs="number"
                                                            placeholder="0"
                                                            style={{ textAlign: 'center', margin: 0, padding: '0.5rem', width: '80px', marginInline: 'auto' }}
                                                            rules={{ required: true, min: 1 }}
                                                        />
                                                    </td>
                                                    <td style={{ padding: '1rem' }}>
                                                        <div className="grid grid-cols-2 gap-2" style={{ maxWidth: '200px' }}>
                                                            <Input control={control} name={`items.${idx}.height`} type="number" placeholder="H" label="Alt" style={{ padding: '4px', fontSize: '12px' }} />
                                                            <Input control={control} name={`items.${idx}.length`} type="number" placeholder="L" label="Lon" style={{ padding: '4px', fontSize: '12px' }} />
                                                            <Input control={control} name={`items.${idx}.width`} type="number" placeholder="W" label="Anc" style={{ padding: '4px', fontSize: '12px' }} />
                                                            <Input control={control} name={`items.${idx}.weight`} type="number" placeholder="Kg" label="Pes" style={{ padding: '4px', fontSize: '12px' }} />
                                                        </div>
                                                    </td>
                                                    <td style={{ padding: '1rem', textAlign: 'center' }}>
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
                                    Crear Documento
                                </Button>
                            </div>
                        </form>
                    </DrawerBody>
                </DrawerContent>
            </Drawer>

            <StockReceptionSelectionDrawer
                isOpen={isStockDrawerOpen}
                onClose={() => setStockDrawerOpen(false)}
                isLoading={isLoadingProducts}
                products={(productsData?.getProducts.data || []) as unknown as any[]}
                totalRecords={productsData?.getProducts.totalRecords || 0}
                currentPage={productsData?.getProducts.currentPage || 1}
                totalPages={productsData?.getProducts.totalPages || 0}
                onSearch={onHandleSearchProducts}
                onChangePage={onHandleChangePageModal}
                onChangeRows={onHandleChangeRowsModal}
                onSort={onHandleSortModal}
                selectedProductIds={watchItems.map(item => item.productId || item.stockId || '')}
                onAddProduct={handleAddProduct}
                onRemoveProduct={handleRemoveStock}
            />
        </>
    )
}

export default CreateStockReceptionDrawer
