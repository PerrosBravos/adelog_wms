import React, { useState, useEffect, useRef } from 'react'
import {
    Drawer,
    DrawerContent,
    DrawerHeader,
    DrawerBody,
    DrawerFooter
} from '@/components/molecules/Drawer'
import { Button, IconButton } from '@/components/atoms/Button'
import Input from '@/components/molecules/Input'
import { XMarkIcon, QrCodeIcon, CheckCircleIcon, ExclamationCircleIcon } from '@heroicons/react/24/outline'
import {
    Batch
} from '@/graphql/graphql-types'
import { useDebounce } from '@/lib/hooks/useDebounce'
import { Spinner } from '@/components/molecules/Spinner' // Assuming we might need a spinner, but I'll implement a simple one if missing or use inline SVG

interface BarcodeSelectionDrawerProps {
    isOpen: boolean
    onClose: () => void
    skuInfo: any | null
    isBatchMode: boolean
    isScanning: boolean
    stockData: any | null
    onAddBarcode: (barcode: string) => void
    onAddBatch: (batch: Batch) => void
    onSearchStockByBarcode: (barcode: string) => void
    foundStocksByBarcode: any[]
    loadingSearch: boolean
}

const BarcodeSelectionDrawer: React.FC<BarcodeSelectionDrawerProps> = ({
    isOpen,
    onClose,
    skuInfo,
    isBatchMode,
    stockData,
    onAddBarcode,
    onAddBatch,
    onSearchStockByBarcode,
    foundStocksByBarcode,
    loadingSearch
}) => {
    const [inputValue, setInputValue] = useState('')
    const debounce = useDebounce
    const inputRef = useRef<HTMLInputElement>(null)

    const [pendingBarcode, setPendingBarcode] = useState<string | null>(null)

    // Combined handler: Acts as scanner buffer + manual input
    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const val = event.target.value
        setInputValue(val)
        debouncedSearch(val)
    }

    const triggerSearchOrScan = (value: string) => {
        if (!value) return
        if (value.length >= 3) {
            onSearchStockByBarcode(value)
        }
    }

    const debouncedSearch = debounce((val: string) => triggerSearchOrScan(val))

    // Handle Enter key for "Scan" effect - Triggers validation
    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            e.preventDefault()
            const target = e.target as HTMLInputElement
            const val = target.value

            if (val && val.trim().length > 0) {
                const code = val.trim()
                setPendingBarcode(code)
                onSearchStockByBarcode(code)
                // Do not auto-add here. Wait for search results.
            }
        }
    }

    // Effect: Validate pending barcode when search completes
    useEffect(() => {
        if (pendingBarcode && !loadingSearch && skuInfo) {
            // Check if we found any stock that MATCHES the current product and contains the barcode
            const match = foundStocksByBarcode.find(stock =>
                stock.id === skuInfo.stockId &&
                stock.stockBarCodes.some((bc: string) => bc === pendingBarcode)
            )

            if (match) {
                onAddBarcode(pendingBarcode)
                setInputValue('')
                onClose()
                setPendingBarcode(null)
            } else {
                // If search is done but no match for this product (could be mismatch or not found)
                // Use pending barcode to inform UI or just clear it?
                // For now, we just clear the pending state so user sees the results (e.g. Red mismatch card)
                // We keep inputValue so user can correct it or see what they scanned.
                setPendingBarcode(null)
            }
        }
    }, [loadingSearch, foundStocksByBarcode, pendingBarcode, skuInfo?.stockId, onAddBarcode, onClose])

    // Auto-focus logic
    useEffect(() => {
        if (isOpen && !isBatchMode) {
            setTimeout(() => inputRef.current?.focus(), 100)
        }
    }, [isOpen, isBatchMode])

    const handleOpenChange = (open: boolean) => {
        if (!open) onClose()
    }

    if (!skuInfo) return null

    return (
        <Drawer isOpen={isOpen} onOpenChange={handleOpenChange} size="full">
            <DrawerContent>
                <DrawerHeader className="border-b border-gray-200 bg-white">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', padding: '0 0.5rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <div style={{
                                width: '40px', height: '40px',
                                backgroundColor: '#e0e7ff', color: '#4f46e5',
                                borderRadius: '8px',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                fontSize: '1.2rem', fontWeight: 700
                            }}>
                                {skuInfo.productName?.charAt(0) || 'P'}
                            </div>
                            <div>
                                <h3 style={{ fontSize: '1.125rem', fontWeight: 700, margin: 0, color: '#111827' }}>
                                    {isBatchMode ? 'Seleccionar Lote' : 'Registrar Stock'}
                                </h3>
                                <p style={{ color: '#6b7280', fontSize: '0.875rem' }}>
                                    {skuInfo.productName} <span style={{ fontFamily: 'monospace', backgroundColor: '#f3f4f6', padding: '1px 6px', borderRadius: '4px', fontWeight: 600 }}>{skuInfo.sku}</span>
                                </p>
                            </div>
                        </div>
                        <IconButton
                            icon={<XMarkIcon style={{ width: '24px', height: '24px' }} />}
                            onClick={onClose}
                            variant="outline"
                            ariaLabel="Cerrar"
                        />
                    </div>
                </DrawerHeader>

                <DrawerBody style={{ padding: 0, display: 'flex', flexDirection: 'column', height: 'calc(100vh - 85px)' }}>
                    {isBatchMode ? (
                        <div style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
                            {/* Search Bar for Batches */}
                            <div style={{ padding: '1.5rem 2rem 0', backgroundColor: '#f9fafb' }}>
                                <div style={{ position: 'relative', width: '100%', maxWidth: '600px', margin: '0 auto' }}>
                                    <Input
                                        value={inputValue}
                                        onChange={(e) => setInputValue(e.target.value)}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter') {
                                                e.preventDefault()
                                                const code = inputValue.trim()
                                                if (!code) return

                                                // Find batch by barcode
                                                const match = stockData?.batches?.find((b: Batch) => b.batchBarcode === code)
                                                if (match) {
                                                    onAddBatch(match)
                                                    onClose()
                                                    setInputValue('')
                                                } else {
                                                    // Optional: Show feedback or just filter
                                                }
                                            }
                                        }}
                                        placeholder="Escanear código de lote o filtrar..."
                                        style={{
                                            paddingLeft: '3rem',
                                            height: '50px',
                                            borderRadius: '10px',
                                            border: '1px solid #d1d5db',
                                            boxShadow: '0 1px 2px rgba(0,0,0,0.05)'
                                        }}
                                        name="batchSearch"
                                    />
                                    <div style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }}>
                                        <QrCodeIcon style={{ width: '20px', height: '20px' }} />
                                    </div>
                                </div>
                            </div>

                            <div style={{ padding: '2rem', flex: 1, backgroundColor: '#f9fafb', overflowY: 'auto' }}>
                                <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                                    {stockData?.batches?.length === 0 ? (
                                        <div style={{ textAlign: 'center', padding: '3rem', color: '#6b7280' }}>
                                            <p>No hay lotes disponibles.</p>
                                        </div>
                                    ) : (
                                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
                                            {stockData?.batches?.filter((b: Batch) => {
                                                if (!inputValue) return true
                                                const search = inputValue.toLowerCase()
                                                return (
                                                    b.batchBarcode?.toLowerCase().includes(search) ||
                                                    String(b.id).includes(search)
                                                )
                                            }).map((batch: Batch, index: number) => (
                                                <div key={batch.id}
                                                    onClick={() => {
                                                        onAddBatch(batch)
                                                        onClose()
                                                    }}
                                                    style={{
                                                        backgroundColor: 'white',
                                                        borderRadius: '12px',
                                                        border: '1px solid #e5e7eb',
                                                        padding: '1.5rem',
                                                        cursor: 'pointer',
                                                        boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
                                                        transition: 'transform 0.2s, box-shadow 0.2s',
                                                        position: 'relative'
                                                    }}
                                                    onMouseEnter={(e) => {
                                                        e.currentTarget.style.transform = 'translateY(-2px)';
                                                        e.currentTarget.style.boxShadow = '0 8px 16px rgba(0,0,0,0.1)';
                                                        e.currentTarget.style.borderColor = '#93c5fd';
                                                    }}
                                                    onMouseLeave={(e) => {
                                                        e.currentTarget.style.transform = 'none';
                                                        e.currentTarget.style.boxShadow = '0 2px 4px rgba(0,0,0,0.05)';
                                                        e.currentTarget.style.borderColor = '#e5e7eb';
                                                    }}
                                                >
                                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                                        <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', color: '#6b7280', letterSpacing: '0.05em' }}>Lote #{batch.id}</span>
                                                        <span style={{ backgroundColor: '#dcfce7', color: '#166534', fontSize: '0.75rem', fontWeight: 700, padding: '2px 8px', borderRadius: '12px' }}>Disponible</span>
                                                    </div>
                                                    <div style={{ marginBottom: '1rem' }}>
                                                        <p style={{ fontSize: '2rem', fontWeight: 700, color: '#111827', lineHeight: 1 }}>{batch.stockQty}</p>
                                                        <p style={{ fontSize: '0.875rem', color: '#6b7280' }}>unidades</p>
                                                    </div>
                                                    <div style={{ borderTop: '1px solid #f3f4f6', paddingTop: '1rem' }}>
                                                        <p style={{ fontFamily: 'monospace', color: '#4b5563', fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                                            <QrCodeIcon style={{ width: '16px', height: '16px' }} />
                                                            {batch.batchBarcode ? (
                                                                // Highlight match if searching
                                                                inputValue && batch.batchBarcode.includes(inputValue) ? (
                                                                    <span style={{ backgroundColor: '#fff3cd', padding: '0 2px' }}>{batch.batchBarcode}</span>
                                                                ) : batch.batchBarcode
                                                            ) : 'Sin Código'}
                                                        </p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    ) : (
                        /* SCANNER MODE LAYOUT */
                        <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>

                            {/* LEFT SIDE: SCANNER INPUT */}
                            <div style={{
                                flex: '0 0 32%',
                                minWidth: '350px',
                                borderRight: '1px solid #e5e7eb',
                                backgroundColor: 'white',
                                padding: '2rem',
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'center',
                                alignItems: 'center',
                                position: 'relative',
                                zIndex: 10
                            }}>
                                <div style={{
                                    width: '140px', height: '140px',
                                    borderRadius: '50%',
                                    backgroundColor: '#eff6ff',
                                    marginBottom: '2rem',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    color: '#3b82f6',
                                    boxShadow: '0 0 0 10px #f0f9ff'
                                }}>
                                    <QrCodeIcon style={{ width: '72px', height: '72px' }} />
                                </div>

                                <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#1e293b', marginBottom: '0.75rem', textAlign: 'center' }}>
                                    Escanear
                                </h2>
                                <p style={{ color: '#64748b', marginBottom: '2.5rem', textAlign: 'center', fontSize: '1rem', lineHeight: '1.5', maxWidth: '80%' }}>
                                    Utilice el lector de códigos o ingrese el código manualmente.
                                </p>

                                <div style={{ width: '100%', maxWidth: '320px', position: 'relative' }}>
                                    <Input
                                        refComponent={inputRef}
                                        value={inputValue}
                                        onChange={handleInputChange}
                                        onKeyDown={handleKeyDown}
                                        placeholder="Esperando lectura..."
                                        style={{
                                            textAlign: 'center',
                                            fontSize: '1.25rem',
                                            fontWeight: '600',
                                            height: '60px',
                                            borderRadius: '12px',
                                            border: '2px solid #e2e8f0',
                                            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)'
                                        }}
                                        name="scannerInput"
                                    />
                                    {loadingSearch && (
                                        <div style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)' }}>
                                            {/* Simple spinner SVG */}
                                            <svg className="animate-spin" viewBox="0 0 24 24" style={{ width: '24px', height: '24px', color: '#3b82f6' }}>
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                            </svg>
                                        </div>
                                    )}
                                </div>
                                <p style={{ marginTop: '1.5rem', fontSize: '0.875rem', color: '#94a3b8', fontWeight: 500 }}>
                                    Presione <kbd style={{ backgroundColor: '#f1f5f9', padding: '2px 6px', borderRadius: '4px', border: '1px solid #cbd5e1', fontSize: '0.75rem' }}>Enter</kbd> para confirmar
                                </p>
                            </div>

                            {/* RIGHT SIDE: RESULTS */}
                            <div style={{
                                flex: 1,
                                backgroundColor: '#f8fafc',
                                padding: '2rem 3rem',
                                overflowY: 'auto'
                            }}>
                                <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                                    <h4 style={{ fontSize: '0.875rem', fontWeight: 700, color: '#64748b', marginBottom: '1.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                        RESULTADOS
                                    </h4>

                                    {foundStocksByBarcode.length > 0 ? (
                                        <div style={{ display: 'grid', gap: '1.5rem' }}>
                                            {foundStocksByBarcode.map((stock, idx) => (
                                                <div key={idx} style={{
                                                    backgroundColor: 'white',
                                                    borderRadius: '12px',
                                                    padding: '0',
                                                    border: '1px solid #e2e8f0',
                                                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)',
                                                    overflow: 'hidden'
                                                }}>
                                                    <div style={{ padding: '1.5rem', borderBottom: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: stock.id === skuInfo.stockId ? '#f0fdf4' : '#fef2f2' }}>
                                                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                                            {stock.id === skuInfo.stockId ?
                                                                <CheckCircleIcon style={{ width: '32px', height: '32px', color: '#16a34a' }} /> :
                                                                <ExclamationCircleIcon style={{ width: '32px', height: '32px', color: '#dc2626' }} />
                                                            }
                                                            <div>
                                                                <p style={{ fontSize: '1.125rem', fontWeight: 700, color: '#0f172a' }}>
                                                                    {stock.id === skuInfo.stockId ? skuInfo.productName : 'Producto Incorrecto'}
                                                                </p>
                                                                <p style={{ fontSize: '0.875rem', color: '#64748b' }}>
                                                                    SKU: <span style={{ fontFamily: 'monospace', fontWeight: 600 }}>{stock.sku}</span>
                                                                </p>
                                                            </div>
                                                        </div>
                                                        <div style={{ textAlign: 'right' }}>
                                                            <div style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', color: '#64748b' }}>Stock Actual</div>
                                                            <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a' }}>{stock.qty}</div>
                                                        </div>
                                                    </div>

                                                    <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                                        <p style={{ fontSize: '0.875rem', fontWeight: 600, color: '#475569' }}>Códigos encontrados en este producto:</p>
                                                        {stock.stockBarCodes.map((bc: string, i: number) => (
                                                            <div key={i} style={{
                                                                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                                                                padding: '1rem', backgroundColor: '#f8fafc', borderRadius: '8px', border: '1px solid #e2e8f0'
                                                            }}>
                                                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                                                    <QrCodeIcon style={{ width: '20px', height: '20px', color: '#64748b' }} />
                                                                    <span style={{ fontFamily: 'monospace', fontSize: '1.125rem', fontWeight: 600, color: '#334155' }}>{bc}</span>
                                                                </div>
                                                                <Button
                                                                    variant="primary"
                                                                    size="sm"
                                                                    onClick={() => {
                                                                        onAddBarcode(bc)
                                                                        onClose()
                                                                    }}
                                                                >
                                                                    Agregar
                                                                </Button>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div style={{
                                            height: '60vh',
                                            display: 'flex',
                                            flexDirection: 'column',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            color: '#cbd5e1',
                                            opacity: 0.8
                                        }}>
                                            <div style={{ marginBottom: '2rem' }}>
                                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor" style={{ width: '120px', height: '120px' }}>
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                                                </svg>
                                            </div>
                                            <p style={{ fontSize: '1.25rem', fontWeight: 600, color: '#94a3b8' }}>Esperando búsqueda...</p>
                                            <p style={{ fontSize: '1rem', color: '#cbd5e1', marginTop: '0.5rem' }}>Los resultados aparecerán aquí</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}
                </DrawerBody>
            </DrawerContent>
        </Drawer>
    )
}

export default BarcodeSelectionDrawer
