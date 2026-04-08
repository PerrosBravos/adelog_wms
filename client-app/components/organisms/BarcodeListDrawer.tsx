import React, { useState } from 'react'
import {
    Drawer,
    DrawerContent,
    DrawerHeader,
    DrawerBody,
    DrawerFooter
} from '@/components/molecules/Drawer'
import { Button, IconButton } from '@/components/atoms/Button'
import { XMarkIcon, TrashIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline'
import IconSelector from '@/components/molecules/IconSelector'

interface BarcodeListDrawerProps {
    isOpen: boolean
    onClose: () => void
    skuInfo: {
        sku: string
        productTitle: string
        productType?: string
    } | null
    barcodes: string[]
    isEditable: boolean
    onRemoveBarcode: (barcode: string) => void
    loadingRemove: boolean
}

const BarcodeListDrawer: React.FC<BarcodeListDrawerProps> = ({
    isOpen,
    onClose,
    skuInfo,
    barcodes,
    isEditable,
    onRemoveBarcode,
    loadingRemove
}) => {
    const [searchTerm, setSearchTerm] = useState('')

    const handleOpenChange = (open: boolean) => {
        if (!open) {
            setSearchTerm('')
            onClose()
        }
    }

    if (!skuInfo) return null

    const filteredBarcodes = barcodes.filter(bc =>
        searchTerm === '' || bc.toLowerCase().includes(searchTerm.toLowerCase())
    )

    return (
        <Drawer isOpen={isOpen} onOpenChange={handleOpenChange} size="md">
            <DrawerContent>
                <DrawerHeader className="border-b border-gray-200" style={{ padding: '1rem 1.5rem', backgroundColor: '#f9fafb' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', width: '100%' }}>
                        <div style={{ paddingRight: '1rem', flex: 1 }}>
                            <h3 style={{ fontSize: '1.125rem', fontWeight: 700, margin: 0, color: '#111827', lineHeight: '1.2' }}>Lista de Códigos de Barra</h3>
                            <div style={{ marginTop: '0.25rem' }}>
                                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: '6px', lineHeight: '1.2' }}>
                                    <p style={{ fontSize: '0.875rem', fontWeight: 600, color: '#374151', margin: 0 }}>{skuInfo.sku}</p>
                                    <span style={{ fontSize: '0.875rem', color: '#9ca3af' }}>|</span>
                                    <p style={{ fontSize: '0.875rem', color: '#4b5563', margin: 0 }}>
                                        {skuInfo.productTitle}
                                    </p>
                                </div>
                                <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginTop: '2px' }}>
                                    <p style={{ fontSize: '0.75rem', color: '#9ca3af', textTransform: 'uppercase', fontWeight: 600, margin: 0 }}>
                                        Unidad
                                    </p>
                                    <span style={{
                                        backgroundColor: '#dcfce7',
                                        color: '#166534',
                                        padding: '2px 8px',
                                        borderRadius: '999px',
                                        fontSize: '0.7rem',
                                        fontWeight: 700
                                    }}>
                                        {barcodes.length} registros
                                    </span>
                                </div>
                            </div>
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
                    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>

                        {/* Search Bar */}
                        <div style={{ position: 'relative', marginBottom: '1.5rem' }}>
                            <div style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }}>
                                <MagnifyingGlassIcon style={{ width: '20px', height: '20px' }} />
                            </div>
                            <input
                                type="text"
                                placeholder="Buscar código..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                style={{
                                    width: '100%',
                                    padding: '10px 16px 10px 40px',
                                    borderRadius: '8px',
                                    border: '1px solid #e5e7eb',
                                    fontSize: '0.875rem',
                                    outline: 'none',
                                    transition: 'border-color 0.2s, box-shadow 0.2s'
                                }}
                                className="focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />
                        </div>

                        {/* List Header */}
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: '40px 1fr 40px',
                            padding: '0.75rem 1rem',
                            backgroundColor: '#f9fafb',
                            borderTop: '1px solid #e5e7eb',
                            borderBottom: '1px solid #e5e7eb',
                            fontSize: '0.75rem',
                            fontWeight: 600,
                            color: '#6b7280',
                            letterSpacing: '0.05em'
                        }}>
                            <div>#</div>
                            <div>CÓDIGO</div>
                            <div></div>
                        </div>

                        {/* List Results */}
                        <div style={{ flex: 1, overflowY: 'auto' }}>
                            {filteredBarcodes.length === 0 ? (
                                <div style={{ padding: '3rem', textAlign: 'center', color: '#9ca3af' }}>
                                    No se encontraron códigos
                                </div>
                            ) : (
                                <div>
                                    {filteredBarcodes.map((barcode, index) => (
                                        <div key={index} style={{
                                            display: 'grid',
                                            gridTemplateColumns: '40px 1fr 40px',
                                            alignItems: 'center',
                                            padding: '1rem', // Keeping generous padding for touch targets
                                            borderBottom: '1px solid #f3f4f6'
                                        }}>
                                            <div style={{ color: '#9ca3af', fontSize: '0.875rem' }}>
                                                {index + 1}
                                            </div>
                                            <div>
                                                <span style={{
                                                    display: 'inline-flex',
                                                    alignItems: 'center',
                                                    gap: '8px',
                                                    backgroundColor: '#f3f4f6',
                                                    padding: '6px 12px',
                                                    borderRadius: '6px',
                                                    fontFamily: 'monospace',
                                                    fontWeight: 600,
                                                    color: '#1f2937',
                                                    fontSize: '0.9rem'
                                                }}>
                                                    {/* Using IconSelector with 'barcode' */}
                                                    <IconSelector name="barcode" width="w-4" height="h-4" color="text-gray-500" />
                                                    {barcode}
                                                </span>
                                            </div>
                                            <div>
                                                {isEditable && (
                                                    <IconButton
                                                        icon={<TrashIcon style={{ width: '18px', height: '18px' }} />}
                                                        onClick={() => onRemoveBarcode(barcode)}
                                                        variant="danger"
                                                        size="sm"
                                                        ariaLabel="Eliminar código"
                                                        disabled={loadingRemove}
                                                    />
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </DrawerBody>

                <DrawerFooter style={{ padding: '1rem 1.5rem', borderTop: '1px solid #e5e7eb' }}>
                    <Button
                        variant="outline" // Changed to outline to match other drawer consistent style
                        fullWidth
                        onClick={onClose}
                    >
                        Cerrar
                    </Button>
                </DrawerFooter>
            </DrawerContent>
        </Drawer>
    )
}

export default BarcodeListDrawer
