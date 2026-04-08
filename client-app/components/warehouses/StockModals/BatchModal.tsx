import React from 'react'
import { Drawer, DrawerContent, DrawerHeader, DrawerBody } from '@/components/molecules/Drawer'
import { Button } from '@/components/atoms/Button'
import { QrCodeIcon } from '@heroicons/react/24/outline'
import { Batch } from '@/graphql/graphql-types'

interface BatchModalProps {
    show: boolean
    productName: string
    batches: Batch[]
    onClose: () => void
}

export const BatchModal: React.FC<BatchModalProps> = ({ show, productName, batches, onClose }) => {
    return (
        <Drawer isOpen={show} onOpenChange={(isOpen) => !isOpen && onClose()} size='lg'>
            <DrawerContent>
                <DrawerHeader>Lotes de Stock</DrawerHeader>

                <DrawerBody>
                    <div style={{ padding: '0 0 24px 0', display: 'flex', flexDirection: 'column', height: '100%' }}>
                        {/* Product Name */}
                        <p style={{
                            fontSize: '14px',
                            color: '#6b7280',
                            margin: '0 0 16px 0',
                            textAlign: 'left'
                        }}>
                            Producto: <span style={{ fontWeight: 600, color: '#111827' }}>{productName}</span>
                        </p>

                        {/* Total Count Badge */}
                        <div style={{
                            display: 'flex',
                            justifyContent: 'flex-end',
                            marginBottom: '16px'
                        }}>
                            <span style={{
                                fontSize: '12px',
                                fontWeight: 600,
                                color: '#2563eb',
                                backgroundColor: '#dbeafe',
                                padding: '4px 12px',
                                borderRadius: '9999px'
                            }}>
                                {batches.length} lotes
                            </span>
                        </div>

                        {/* Batches List */}
                        <div style={{
                            flex: 1,
                            overflowY: 'auto',
                            marginBottom: '20px'
                        }}>
                            {batches.length > 0 ? (
                                <div style={{
                                    border: '1px solid #e5e7eb',
                                    borderRadius: '8px',
                                    overflow: 'hidden'
                                }}>
                                    {batches.map((batch, idx) => (
                                        <div
                                            key={batch.id}
                                            style={{
                                                backgroundColor: 'white',
                                                padding: '16px',
                                                borderBottom: idx < batches.length - 1 ? '1px solid #f3f4f6' : 'none',
                                                transition: 'background-color 0.15s'
                                            }}
                                            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f9fafb'}
                                            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'white'}
                                        >
                                            {/* Batch Header */}
                                            <div style={{
                                                display: 'flex',
                                                alignItems: 'start',
                                                justifyContent: 'space-between',
                                                marginBottom: '8px'
                                            }}>
                                                <div>
                                                    <h6 style={{
                                                        fontSize: '14px',
                                                        fontWeight: 700,
                                                        color: '#111827',
                                                        margin: '0 0 4px 0'
                                                    }}>
                                                        Lote #{idx + 1}
                                                    </h6>
                                                    <p style={{
                                                        fontSize: '12px',
                                                        color: '#6b7280',
                                                        fontFamily: 'monospace',
                                                        margin: 0
                                                    }}>
                                                        {batch.batchBarcode}
                                                    </p>
                                                </div>
                                                <span style={{
                                                    display: 'inline-flex',
                                                    alignItems: 'center',
                                                    padding: '4px 10px',
                                                    borderRadius: '9999px',
                                                    fontSize: '11px',
                                                    fontWeight: 600,
                                                    backgroundColor: '#dbeafe',
                                                    color: '#2563eb'
                                                }}>
                                                    {batch.stockQty} Unidades
                                                </span>
                                            </div>

                                            {/* Expandable Codes Section */}
                                            {batch.stockBarCodes.length > 0 && (
                                                <details style={{ marginTop: '12px' }}>
                                                    <summary
                                                        style={{
                                                            display: 'flex',
                                                            alignItems: 'center',
                                                            fontSize: '12px',
                                                            fontWeight: 500,
                                                            color: '#6b7280',
                                                            cursor: 'pointer',
                                                            userSelect: 'none',
                                                            listStyle: 'none'
                                                        }}
                                                        onMouseEnter={(e) => e.currentTarget.style.color = '#3b82f6'}
                                                        onMouseLeave={(e) => e.currentTarget.style.color = '#6b7280'}
                                                    >
                                                        <span style={{ marginRight: '4px' }}>▸</span>
                                                        Ver {batch.stockBarCodes.length} código{batch.stockBarCodes.length !== 1 ? 's' : ''} individual{batch.stockBarCodes.length !== 1 ? 'es' : ''}
                                                    </summary>
                                                    <div style={{
                                                        marginTop: '8px',
                                                        paddingLeft: '20px',
                                                        display: 'grid',
                                                        gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
                                                        gap: '8px'
                                                    }}>
                                                        {batch.stockBarCodes.map((code, cIdx) => (
                                                            <div
                                                                key={cIdx}
                                                                style={{
                                                                    display: 'flex',
                                                                    alignItems: 'center',
                                                                    gap: '6px',
                                                                    fontSize: '12px',
                                                                    color: '#4b5563',
                                                                    backgroundColor: '#f9fafb',
                                                                    padding: '6px 8px',
                                                                    borderRadius: '4px',
                                                                    border: '1px solid #f3f4f6'
                                                                }}
                                                            >
                                                                <QrCodeIcon style={{ width: '14px', height: '14px', color: '#9ca3af' }} />
                                                                <span style={{ fontFamily: 'monospace', fontSize: '11px' }}>{code}</span>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </details>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div style={{
                                    textAlign: 'center',
                                    padding: '32px 16px',
                                    color: '#9ca3af',
                                    fontStyle: 'italic'
                                }}>
                                    No hay lotes registrados para este producto.
                                </div>
                            )}
                        </div>

                        {/* Close Button */}
                        <Button onClick={onClose} fullWidth variant='primary'>
                            Cerrar
                        </Button>
                    </div>
                </DrawerBody>
            </DrawerContent>
        </Drawer>
    )
}
