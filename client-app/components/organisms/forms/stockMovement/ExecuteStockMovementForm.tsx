import React, { ChangeEvent, useEffect, useRef, useState } from 'react'
import { StatusBadge } from '@/components/molecules/Table'
import {
    useGetStockMovementByIdQuery,
    useAddCodebarStockMovementMutation,
    useRemoveCodebarFromStockMovementMutation,
    useAddStockFromStockMovementMutation,
    StatusEnum,
    MovementOperationEnum
} from '@/graphql/graphql-types'
import { Button, IconButton } from '@/components/atoms/Button'
import Message from '@/lib/message'
import { useRouter } from 'next/router'
import { STOCK_MOVEMENTS_ROUTE } from '@/utils/routes'
import { ConfirmModal } from '@/components/molecules/Modal'
import { ArrowLeftIcon, QrCodeIcon, ExclamationCircleIcon } from '@heroicons/react/24/outline'
import { useApolloClient } from '@apollo/client'
import { GET_STOCK_BY_ID } from '@/utils/queries'

const LoadingSpinner = () => (
    <div className="flex items-center justify-center p-4">
        <div className="w-8 h-8 border-4 border-blue-500 rounded-full animate-spin border-t-transparent"></div>
    </div>
)

interface ExecuteStockMovementFormProps {
    stockMovementId: string
}

const ExecuteStockMovementForm: React.FC<ExecuteStockMovementFormProps> = ({ stockMovementId }) => {
    const router = useRouter()
    const barcodeInputRef = useRef<HTMLInputElement>(null)
    const [barcodeScan, setBarcodeScan] = useState('')
    const [scanningItem, setScanningItem] = useState<{ sku: string, id: string, stockId: string } | null>(null)
    const [showConfirmModal, setShowConfirmModal] = useState(false)

    // Data Fetching
    const { data, loading, refetch } = useGetStockMovementByIdQuery({
        variables: { id: stockMovementId },
        fetchPolicy: 'network-only',
        notifyOnNetworkStatusChange: true
    })

    const stockMovement = data?.getStockMovementById?.data
    const items = stockMovement?.items || []


    // Mutations
    const [addBarcode, { loading: addingBarcode }] = useAddCodebarStockMovementMutation({
        onCompleted: (data) => {
            if (data.addCodebarStockMovement?.status === StatusEnum.OK) {
                Message.okMessage('Código agregado')
                setBarcodeScan('')
                refetch()
            } else {
                Message.errorMessage(data.addCodebarStockMovement?.message || 'Error al agregar código')
            }
        },
        onError: (err) => Message.errorMessage(err.message)
    })

    const [removeBarcode, { loading: removingBarcode }] = useRemoveCodebarFromStockMovementMutation({
        onCompleted: (data) => {
            if (data.removeCodebarFromStockMovement?.status === StatusEnum.OK) {
                Message.okMessage('Código eliminado')
                refetch()
            } else {
                Message.errorMessage(data.removeCodebarFromStockMovement?.message || 'Error al eliminar código')
            }
        },
        onError: (err) => Message.errorMessage(err.message)
    })

    const [processMovement, { loading: processing }] = useAddStockFromStockMovementMutation({
        onCompleted: (data) => {
            if (data.addStockFromStockMovement?.status === StatusEnum.OK) {
                Message.okMessage('Movimiento completado exitosamente')
                router.push(STOCK_MOVEMENTS_ROUTE.url)
            } else {
                Message.errorMessage(data.addStockFromStockMovement?.message || 'Error al procesar movimiento')
            }
        },
        onError: (err) => Message.errorMessage(err.message)
    })

    // Logic
    const handleScan = (code: string) => {
        if (!code) return

        // Find item that matches this barcode?
        // Actually, we don't know which item the barcode belongs to unless we check against product DB or if use 'addCodebarStockMovement' API does the matching.
        // The API `addCodebarStockMovement` expects `AddBarcodesStockMovementDto`.
        // Input: { items: [{ id: itemId, barCodes: [code] }] } ??
        // Let's check the DTO definition if possible.
        // Assuming we need to know WHICH item ID to attach the barcode to.

        // Strategy: We can try to add it to the first incomplete item that matches the product?
        // But we don't know the product of the barcode locally unless we fetch it.
        // Or maybe just send it and let backend decide?
        // `utils/mutation.ts` says `addCodebarStockMovement($addBarcodesInput: AddBarcodesStockMovementDto!)`

        // For now, let's assume the USER selects an item to scan INTO, or we just try to add to any matching item.
        // Given the UI in reception often asks to click "Scan" on a specific item row.

        if (scanningItem) {
            addBarcode({
                variables: {
                    addBarcodesInput: {
                        id: stockMovementId,
                        items: [{
                            id: scanningItem.id,
                            stockId: scanningItem.stockId, // wait, stockId is ID?
                            barCodes: [code]
                            // The API might expect `stockId` or `id` (item id).
                            // In `utils/mutation.ts`: items { id, stockId, sku ... }
                            // In `stockReception` it does `items: [{ id: skuInfo.id, barCodes: [barcode], stockId: skuInfo.stockId }]`
                            // So we need item ID and stock ID.
                        }]
                    }
                }
            })
        } else {
            Message.errorMessage('Por favor seleccione un producto para escanear')
        }
    }

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            handleScan(barcodeScan)
        }
    }

    const handleConfirmProcess = () => {
        processMovement({ variables: { stockMovementId } })
    }

    // Auto focus
    useEffect(() => {
        if (scanningItem) {
            barcodeInputRef.current?.focus()
        }
    }, [scanningItem])

    // Validation State
    const [validationErrors, setValidationErrors] = useState<Record<string, string>>({})
    const [validating, setValidating] = useState(false)
    const client = useApolloClient()

    // Validate Batches
    useEffect(() => {
        const validateBatches = async () => {
            if (!items.length) return

            const batchItems = items.filter(i =>
                i.movementOperation === MovementOperationEnum.MOVE_BATCH && i.batchIdOrigin
            )

            if (batchItems.length === 0) return

            setValidating(true)
            const errors: Record<string, string> = {}

            try {
                await Promise.all(batchItems.map(async (item) => {
                    try {
                        const { data } = await client.query({
                            query: GET_STOCK_BY_ID,
                            variables: { getStockByIdId: item.stockId },
                            fetchPolicy: 'network-only' // Ensure freshness
                        })

                        const stock = data?.getStockById?.data
                        if (!stock) {
                            errors[item.id] = 'Stock no encontrado'
                            return
                        }

                        const batchExists = stock.batches?.some((b: any) => b.id === item.batchIdOrigin)
                        if (!batchExists) {
                            errors[item.id] = 'Lote no encontrado en origen'
                        } else {
                            // Optional: Check qty?
                            // const batch = stock.batches.find(b => b.id === item.batchIdOrigin)
                            // if (batch.stockQty < item.stockQty) errors[item.id] = 'Stock insuficiente'
                        }
                    } catch (err) {
                        console.error('Error validating item', item.id, err)
                        errors[item.id] = 'Error al validar'
                    }
                }))

                setValidationErrors(errors)
            } catch (error) {
                console.error('Validation error', error)
            } finally {
                setValidating(false)
            }
        }

        validateBatches()
    }, [items, client])

    if (loading) return <LoadingSpinner />

    const hasErrors = Object.keys(validationErrors).length > 0
    const allComplete = items.every(i => i.isReadyToMoveStockProcess && !validationErrors[i.id])

    return (
        <div className="stock-movement-verification">
            {/* Header */}
            <div className="stock-movement-verification__header">
                <div className="stock-movement-verification__header-left">
                    <IconButton
                        icon={<ArrowLeftIcon style={{ width: '20px', height: '20px' }} />}
                        onClick={() => router.back()}
                        variant="outline"
                        ariaLabel="Volver"
                    />
                    <div>
                        <h1 className="stock-movement-verification__header-title">Verificar Movimiento</h1>
                        <p className="stock-movement-verification__header-subtitle">ID: {stockMovement?.id}</p>
                    </div>
                </div>
                <div className="stock-movement-verification__header-actions">
                    <Button
                        disabled={!allComplete || processing || items.length === 0 || hasErrors || validating}
                        onClick={() => setShowConfirmModal(true)}
                        variant="primary"
                    >
                        {processing ? 'Procesando...' : validating ? 'Validando...' : 'Confirmar Movimiento'}
                    </Button>
                </div>
            </div>

            {/* Scanner Input Area */}
            <div className={`stock-movement-verification__scanner ${scanningItem ? 'is-active' : 'is-disabled'}`}>
                <div className="stock-movement-verification__scanner-content">
                    <div className={`stock-movement-verification__scanner-icon ${scanningItem ? 'is-active' : 'is-inactive'}`}>
                        <QrCodeIcon />
                    </div>
                    <div className="stock-movement-verification__scanner-input-wrapper">
                        <label className="stock-movement-verification__scanner-label">
                            {scanningItem ? (
                                <span>Escaneando SKU: <span className="highlight">{scanningItem.sku}</span></span>
                            ) : (
                                'Seleccione un producto de la lista abajo para comenzar'
                            )}
                        </label>
                        <input
                            ref={barcodeInputRef}
                            type="text"
                            value={barcodeScan}
                            onChange={(e) => setBarcodeScan(e.target.value)}
                            onKeyDown={handleKeyDown}
                            disabled={!scanningItem || addingBarcode}
                            className="stock-movement-verification__scanner-input"
                            placeholder={scanningItem ? "Escanee código aquí..." : "Esperando selección..."}
                        />
                        <p className="stock-movement-verification__scanner-help">
                            {scanningItem
                                ? "Presione Enter después de escanear o tipear el código."
                                : "Haga clic en 'Escanear' en un ítem de la lista."}
                        </p>
                    </div>
                    {scanningItem && (
                        <Button onClick={() => setScanningItem(null)} variant="outline">
                            Cancelar
                        </Button>
                    )}
                </div>
            </div>

            {/* Items List */}
            <div className="stock-movement-verification__list">
                <div className="stock-movement-verification__list-header">
                    <h3>Productos a Mover</h3>
                    <div className="stats">
                        <span>Total Items: <strong>{items.length}</strong></span>
                        <span className="success">Completados: <strong>{items.filter(i => i.isReadyToMoveStockProcess && !validationErrors[i.id]).length}</strong></span>
                    </div>
                </div>

                <div className="stock-movement-verification__list-items">
                    {items.map((item, idx) => {
                        const currentCount = item.stockBarcodes?.length || 0
                        const hasError = !!validationErrors[item.id]
                        const isComplete = item.isReadyToMoveStockProcess && !hasError
                        const isSelected = scanningItem?.id === item.id

                        // Condition to show progress: ONLY if it's UNIT movement AND barcode is mandatory
                        const showProgressBar = item.movementOperation === MovementOperationEnum.MOVE_STOCKS && item.barcodeMandatory

                        return (
                            <div
                                key={item.id}
                                className={`stock-movement-verification__list-item ${isSelected ? 'is-selected' : ''} ${hasError ? 'has-error' : ''}`}
                                style={hasError ? { borderLeft: '4px solid #ef4444', backgroundColor: '#fef2f2' } : {}}
                            >
                                <div className="item-content">
                                    <div className="item-info">
                                        <div className="title-row">
                                            <span className="sku">{item.sku}</span>
                                            {hasError ? (
                                                <StatusBadge status="danger">Error</StatusBadge>
                                            ) : isComplete ? (
                                                <StatusBadge status="success">Completado</StatusBadge>
                                            ) : (
                                                <StatusBadge status="warning">Pendiente</StatusBadge>
                                            )}
                                        </div>

                                        {showProgressBar ? (
                                            <div className="progress-row">
                                                <span>Progreso:</span>
                                                <div className="progress-bar">
                                                    <div
                                                        className={`fill ${isComplete ? 'is-green' : 'is-blue'}`}
                                                        style={{ width: `${Math.min((currentCount / item.stockQty) * 100, 100)}%` }}
                                                    />
                                                </div>
                                                <span className="count">{currentCount} / {item.stockQty}</span>
                                            </div>
                                        ) : (
                                            <div className="progress-row">
                                                <span
                                                    style={{
                                                        color: validationErrors[item.id] ? '#ef4444' : '#6b7280',
                                                        fontSize: '0.875rem',
                                                        fontStyle: 'italic',
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        gap: '4px'
                                                    }}
                                                >
                                                    {validationErrors[item.id] ? (
                                                        <>
                                                            <ExclamationCircleIcon style={{ width: 16, height: 16 }} />
                                                            {validationErrors[item.id]}
                                                        </>
                                                    ) : (
                                                        item.movementOperation === MovementOperationEnum.MOVE_BATCH
                                                            ? 'Movimiento por Lote (Escaneo no requerido)'
                                                            : 'Lote/No requiere escaneo'
                                                    )}
                                                </span>
                                            </div>
                                        )}

                                        {/* Scanned Codes List */}
                                        {item.stockBarcodes && item.stockBarcodes.length > 0 && (
                                            <div className="barcodes-list">
                                                {item.stockBarcodes.map((code, cIdx) => (
                                                    <span key={cIdx} className="barcode-tag">
                                                        {code}
                                                        <button
                                                            onClick={(e) => {
                                                                e.stopPropagation()
                                                                if (confirm('¿Eliminar este código?')) {
                                                                    removeBarcode({
                                                                        variables: {
                                                                            removeBarcodesInput: {
                                                                                id: stockMovementId,
                                                                                items: [{
                                                                                    id: item.id,
                                                                                    stockId: item.stockId,
                                                                                    barCodes: [code]
                                                                                }]
                                                                            }
                                                                        }
                                                                    })
                                                                }
                                                            }}
                                                            className="remove-btn"
                                                            title="Eliminar código"
                                                        >
                                                            &times;
                                                        </button>
                                                    </span>
                                                ))}
                                            </div>
                                        )}
                                    </div>

                                    <div className="item-actions">
                                        {!isComplete && !isSelected && (
                                            <Button
                                                variant="outline"
                                                onClick={() => {
                                                    setBarcodeScan('')
                                                    setScanningItem({ sku: item.sku, id: item.id, stockId: item.stockId })
                                                }}
                                            >
                                                Verificar
                                            </Button>
                                        )}
                                        {isSelected && (
                                            <div className="scanning-badge">
                                                <div className="dot"></div>
                                                Escaneando...
                                            </div>
                                        )}
                                        {isComplete && (
                                            <div className="verified-badge">
                                                <svg style={{ width: '20px', height: '20px' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                                </svg>
                                                Verificado
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>

            <ConfirmModal
                isOpen={showConfirmModal}
                onClose={() => setShowConfirmModal(false)}
                onConfirm={handleConfirmProcess}
                title="Confirmar Movimiento"
                message="¿Estás seguro que deseas confirmar este movimiento de stock?"
                confirmText="Confirmar"
                cancelText="Cancelar"
                variant="info"
                isLoading={processing}
            />
        </div>
    )
}

export default ExecuteStockMovementForm
