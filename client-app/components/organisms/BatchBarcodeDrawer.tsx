import React from 'react'
import {
    Drawer,
    DrawerContent,
    DrawerHeader,
    DrawerBody,
    DrawerFooter
} from '@/components/molecules/Drawer'
import { Button, IconButton } from '@/components/atoms/Button'
import { XMarkIcon, TrashIcon } from '@heroicons/react/24/outline'
import IconSelector from '@/components/molecules/IconSelector'

interface BatchBarcodeDrawerProps {
    isOpen: boolean
    onClose: () => void
    skuInfo: {
        sku: string
        productTitle: string
        productType: 'UNIT' | 'BATCH'
    } | null
    batchBarcode: string | null
    onRemove?: () => void
    isEditable?: boolean
}

const BatchBarcodeDrawer: React.FC<BatchBarcodeDrawerProps> = ({
    isOpen,
    onClose,
    skuInfo,
    batchBarcode,
    onRemove,
    isEditable = false
}) => {
    return (
        <Drawer isOpen={isOpen} onOpenChange={(open) => !open && onClose()} size="md">
            <DrawerContent>
                <DrawerHeader className="border-b border-gray-200" style={{ padding: '1rem 1.5rem', backgroundColor: '#f9fafb' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', width: '100%' }}>
                        <div style={{ paddingRight: '1rem', flex: 1 }}>
                            <h3 style={{ fontSize: '1.125rem', fontWeight: 700, margin: 0, color: '#111827', lineHeight: '1.2' }}>Código de Barras del Lote</h3>
                            {skuInfo && (
                                <div style={{ marginTop: '0.25rem' }}>
                                    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: '6px', lineHeight: '1.2' }}>
                                        <p style={{ fontSize: '0.875rem', fontWeight: 600, color: '#374151', margin: 0 }}>{skuInfo.sku}</p>
                                        <span style={{ fontSize: '0.875rem', color: '#9ca3af' }}>|</span>
                                        <p style={{ fontSize: '0.875rem', color: '#4b5563', margin: 0 }}>
                                            {skuInfo.productTitle}
                                        </p>
                                    </div>
                                    <p style={{ fontSize: '0.75rem', color: '#9ca3af', marginTop: '2px', textTransform: 'uppercase', fontWeight: 600, margin: 0 }}>
                                        {skuInfo.productType === 'UNIT' ? 'Unidad' : 'Lote'}
                                    </p>
                                </div>
                            )}
                        </div>
                        <div style={{ flexShrink: 0 }}>
                            <IconButton
                                icon={<XMarkIcon style={{ width: '24px', height: '24px' }} />}
                                onClick={onClose}
                                variant="outline"
                                ariaLabel="Cerrar"
                            />
                        </div>
                    </div>
                </DrawerHeader>

                <DrawerBody style={{ padding: '1.5rem', backgroundColor: '#fff' }}>
                    {batchBarcode ? (
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            padding: '1rem',
                            backgroundColor: '#f9fafb',
                            borderRadius: '8px',
                            border: '1px solid #e5e7eb'
                        }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <div style={{
                                    width: '40px',
                                    height: '40px',
                                    borderRadius: '50%',
                                    backgroundColor: '#eff6ff',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: '#2563eb'
                                }}>
                                    {/* Barcode Icon */}
                                    <IconSelector name="barcode" width="w-6" />
                                </div>
                                <div>
                                    <p style={{ fontSize: '0.75rem', color: '#6b7280', marginBottom: '2px' }}>Código de Lote</p>
                                    <p style={{ fontSize: '1rem', fontWeight: 600, color: '#111827', fontFamily: 'monospace' }}>
                                        {batchBarcode}
                                    </p>
                                </div>
                            </div>

                            {isEditable && onRemove && (
                                <IconButton
                                    icon={<TrashIcon style={{ width: '20px', height: '20px' }} />}
                                    variant="danger"
                                    onClick={onRemove}
                                    ariaLabel="Eliminar lote"
                                    style={{
                                        border: 'none',
                                        backgroundColor: '#fee2e2',
                                        color: '#ef4444'
                                    }}
                                />
                            )}
                        </div>
                    ) : (
                        <div style={{ textAlign: 'center', padding: '2rem', color: '#9ca3af' }}>
                            <p>No hay código de lote asignado.</p>
                        </div>
                    )}
                </DrawerBody>

                <DrawerFooter style={{ padding: '1rem 1.5rem', borderTop: '1px solid #e5e7eb' }}>
                    <Button variant="outline" onClick={onClose} style={{ width: '100%' }}>
                        Cerrar
                    </Button>
                </DrawerFooter>
            </DrawerContent>
        </Drawer>
    )
}

export default BatchBarcodeDrawer
