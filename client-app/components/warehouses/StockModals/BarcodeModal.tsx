import React, { useState } from 'react'
import { Drawer, DrawerContent, DrawerHeader, DrawerBody } from '@/components/molecules/Drawer'
import { QrCodeIcon } from '@heroicons/react/24/outline'
import { Button } from '@/components/atoms/Button'

interface BarcodeModalProps {
    show: boolean
    productName: string
    barcodes: string[]
    onClose: () => void
}

export const BarcodeModal: React.FC<BarcodeModalProps> = ({ show, productName, barcodes, onClose }) => {
    const [search, setSearch] = useState('')
    const [page, setPage] = useState(1)

    const filteredBarcodes = barcodes.filter(b => b.toLowerCase().includes(search.toLowerCase()))
    const totalPages = Math.ceil(filteredBarcodes.length / 5)
    const paginatedBarcodes = filteredBarcodes.slice((page - 1) * 5, page * 5)

    // Reset search and page when modal closes
    React.useEffect(() => {
        if (!show) {
            setSearch('')
            setPage(1)
        }
    }, [show])

    // Get page numbers for pagination
    const getPageNumbers = () => {
        const pages: (number | string)[] = []
        const maxVisible = 5

        if (totalPages <= maxVisible) {
            for (let i = 1; i <= totalPages; i++) {
                pages.push(i)
            }
        } else {
            pages.push(1)
            if (page > 3) pages.push('...')
            for (
                let i = Math.max(2, page - 1);
                i <= Math.min(totalPages - 1, page + 1);
                i++
            ) {
                pages.push(i)
            }
            if (page < totalPages - 2) pages.push('...')
            pages.push(totalPages)
        }

        return pages
    }

    return (
        <Drawer isOpen={show} onOpenChange={(isOpen) => !isOpen && onClose()} size='lg'>
            <DrawerContent>
                <DrawerHeader>Códigos de Barra</DrawerHeader>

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
                                color: '#059669',
                                backgroundColor: '#d1fae5',
                                padding: '4px 12px',
                                borderRadius: '9999px'
                            }}>
                                {barcodes.length} registros
                            </span>
                        </div>

                        {/* Search Input */}
                        <div style={{ marginBottom: '16px' }}>
                            <div style={{ position: 'relative' }}>
                                <input
                                    type="text"
                                    placeholder="Buscar código..."
                                    value={search}
                                    onChange={(e) => {
                                        setSearch(e.target.value)
                                        setPage(1)
                                    }}
                                    style={{
                                        width: '100%',
                                        padding: '10px 12px 10px 40px',
                                        borderRadius: '8px',
                                        border: '1px solid #d1d5db',
                                        fontSize: '14px',
                                        color: '#374151',
                                        outline: 'none',
                                        boxSizing: 'border-box',
                                        transition: 'border-color 0.2s'
                                    }}
                                    onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
                                    onBlur={(e) => e.target.style.borderColor = '#d1d5db'}
                                />
                                <div style={{
                                    position: 'absolute',
                                    left: '12px',
                                    top: '50%',
                                    transform: 'translateY(-50%)',
                                    color: '#9ca3af'
                                }}>
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                    </svg>
                                </div>
                            </div>
                        </div>

                        {/* Table */}
                        <div style={{
                            border: '1px solid #e5e7eb',
                            borderRadius: '8px',
                            overflow: 'hidden',
                            marginBottom: '20px',
                            flex: 1,
                            display: 'flex',
                            flexDirection: 'column'
                        }}>
                            <table style={{
                                width: '100%',
                                borderCollapse: 'collapse',
                                fontSize: '14px'
                            }}>
                                <thead>
                                    <tr style={{ backgroundColor: '#f9fafb' }}>
                                        <th style={{
                                            padding: '12px 16px',
                                            textAlign: 'center',
                                            fontWeight: 600,
                                            fontSize: '12px',
                                            color: '#6b7280',
                                            textTransform: 'uppercase',
                                            borderBottom: '1px solid #e5e7eb',
                                            width: '60px'
                                        }}>
                                            #
                                        </th>
                                        <th style={{
                                            padding: '12px 16px',
                                            textAlign: 'center',
                                            fontWeight: 600,
                                            fontSize: '12px',
                                            color: '#6b7280',
                                            textTransform: 'uppercase',
                                            borderBottom: '1px solid #e5e7eb'
                                        }}>
                                            Código
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {paginatedBarcodes.map((barcode, idx) => (
                                        <tr
                                            key={idx}
                                            style={{
                                                backgroundColor: 'white',
                                                transition: 'background-color 0.15s'
                                            }}
                                            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f9fafb'}
                                            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'white'}
                                        >
                                            <td style={{
                                                padding: '14px 16px',
                                                textAlign: 'center',
                                                fontWeight: 500,
                                                color: '#9ca3af',
                                                borderBottom: idx < paginatedBarcodes.length - 1 ? '1px solid #f3f4f6' : 'none'
                                            }}>
                                                {(page - 1) * 5 + idx + 1}
                                            </td>
                                            <td style={{
                                                padding: '14px 16px',
                                                textAlign: 'center',
                                                borderBottom: idx < paginatedBarcodes.length - 1 ? '1px solid #f3f4f6' : 'none'
                                            }}>
                                                <div style={{
                                                    display: 'inline-flex',
                                                    alignItems: 'center',
                                                    gap: '8px',
                                                    padding: '6px 12px',
                                                    borderRadius: '6px',
                                                    backgroundColor: '#f3f4f6',
                                                    fontFamily: 'monospace',
                                                    fontSize: '14px',
                                                    fontWeight: 600,
                                                    color: '#374151'
                                                }}>
                                                    <QrCodeIcon className="w-4 h-4 text-gray-400" />
                                                    {barcode}
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                    {filteredBarcodes.length === 0 && (
                                        <tr>
                                            <td
                                                colSpan={2}
                                                style={{
                                                    padding: '32px 16px',
                                                    textAlign: 'center',
                                                    color: '#9ca3af',
                                                    fontStyle: 'italic'
                                                }}
                                            >
                                                No se encontraron códigos
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>

                            {/* Pagination Footer */}
                            {filteredBarcodes.length > 0 && (
                                <div style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    padding: '12px 16px',
                                    borderTop: '1px solid #e5e7eb',
                                    backgroundColor: '#f9fafb',
                                    marginTop: 'auto'
                                }}>
                                    {/* Info Section */}
                                    <span style={{ fontSize: '13px', color: '#6b7280', fontWeight: 500 }}>
                                        Mostrando {(page - 1) * 5 + 1}-{Math.min(page * 5, filteredBarcodes.length)} de {filteredBarcodes.length}
                                    </span>

                                    {/* Pagination Buttons */}
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                                        {/* Previous Button */}
                                        <button
                                            onClick={() => setPage(p => Math.max(1, p - 1))}
                                            disabled={page === 1}
                                            style={{
                                                width: '32px',
                                                height: '32px',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                borderRadius: '6px',
                                                border: '1px solid #e5e7eb',
                                                backgroundColor: 'white',
                                                color: page === 1 ? '#9ca3af' : '#374151',
                                                cursor: page === 1 ? 'not-allowed' : 'pointer',
                                                transition: 'all 0.15s'
                                            }}
                                            onMouseEnter={(e) => {
                                                if (page !== 1) {
                                                    e.currentTarget.style.backgroundColor = '#f9fafb'
                                                }
                                            }}
                                            onMouseLeave={(e) => {
                                                if (page !== 1) {
                                                    e.currentTarget.style.backgroundColor = 'white'
                                                }
                                            }}
                                        >
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                strokeWidth={2}
                                                stroke="currentColor"
                                                style={{ width: '16px', height: '16px' }}
                                            >
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                                            </svg>
                                        </button>

                                        {/* Page Numbers */}
                                        {getPageNumbers().map((pageNum, index) =>
                                            pageNum === '...' ? (
                                                <span
                                                    key={`ellipsis-${index}`}
                                                    style={{
                                                        width: '32px',
                                                        height: '32px',
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center',
                                                        color: '#9ca3af',
                                                        fontSize: '13px'
                                                    }}
                                                >
                                                    ...
                                                </span>
                                            ) : (
                                                <button
                                                    key={pageNum}
                                                    onClick={() => setPage(pageNum as number)}
                                                    style={{
                                                        width: '32px',
                                                        height: '32px',
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center',
                                                        borderRadius: '6px',
                                                        border: pageNum === page ? 'none' : '1px solid #e5e7eb',
                                                        backgroundColor: pageNum === page ? '#3b82f6' : 'white',
                                                        color: pageNum === page ? 'white' : '#374151',
                                                        fontSize: '13px',
                                                        fontWeight: pageNum === page ? 700 : 500,
                                                        cursor: 'pointer',
                                                        transition: 'all 0.15s'
                                                    }}
                                                    onMouseEnter={(e) => {
                                                        if (pageNum !== page) {
                                                            e.currentTarget.style.backgroundColor = '#f9fafb'
                                                        }
                                                    }}
                                                    onMouseLeave={(e) => {
                                                        if (pageNum !== page) {
                                                            e.currentTarget.style.backgroundColor = 'white'
                                                        }
                                                    }}
                                                >
                                                    {pageNum}
                                                </button>
                                            )
                                        )}

                                        {/* Next Button */}
                                        <button
                                            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                                            disabled={page >= totalPages}
                                            style={{
                                                width: '32px',
                                                height: '32px',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                borderRadius: '6px',
                                                border: '1px solid #e5e7eb',
                                                backgroundColor: 'white',
                                                color: page >= totalPages ? '#9ca3af' : '#374151',
                                                cursor: page >= totalPages ? 'not-allowed' : 'pointer',
                                                transition: 'all 0.15s'
                                            }}
                                            onMouseEnter={(e) => {
                                                if (page < totalPages) {
                                                    e.currentTarget.style.backgroundColor = '#f9fafb'
                                                }
                                            }}
                                            onMouseLeave={(e) => {
                                                if (page < totalPages) {
                                                    e.currentTarget.style.backgroundColor = 'white'
                                                }
                                            }}
                                        >
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                strokeWidth={2}
                                                stroke="currentColor"
                                                style={{ width: '16px', height: '16px' }}
                                            >
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Close Button */}
                        <Button
                            onClick={onClose}
                            fullWidth
                            variant='primary'
                        >
                            Cerrar
                        </Button>
                    </div>
                </DrawerBody>
            </DrawerContent>
        </Drawer>
    )
}
