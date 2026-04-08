import React, { ReactNode } from 'react'

interface Column {
    key: string
    label: string
    sortable?: boolean
    align?: 'left' | 'center' | 'right'
    width?: string
    render?: (value: any, row: any, rowIndex: number) => ReactNode
}

interface TableProps {
    columns: Column[]
    data: any[]
    loading?: boolean
    striped?: boolean
    hoverable?: boolean
    compact?: boolean
    emptyMessage?: string
    onRowClick?: (row: any) => void
}

export const Table: React.FC<TableProps> = ({
    columns,
    data,
    loading = false,
    striped = false,
    hoverable = true,
    compact = false,
    emptyMessage = 'No hay datos disponibles',
    onRowClick
}) => {
    const getTableClasses = () => {
        const classes = ['table']
        if (striped) classes.push('table--striped')
        if (hoverable) classes.push('table--hoverable')
        if (compact) classes.push('table--compact')
        return classes.join(' ')
    }

    const getCellAlignment = (align?: string) => {
        if (align === 'center') return 'table-cell--center'
        if (align === 'right') return 'table-cell--numeric'
        return ''
    }

    if (loading) {
        return (
            <div className="table-empty">
                <p className="table-empty__title">Cargando...</p>
                <p className="table-empty__description">Por favor espere</p>
            </div>
        )
    }

    if (!data || data.length === 0) {
        return (
            <div className="table-empty">
                <p className="table-empty__title">Sin resultados</p>
                <p className="table-empty__description">{emptyMessage}</p>
            </div>
        )
    }

    return (
        <div className="table-wrapper">
            <div className={getTableClasses()}>
                <table>
                    <thead>
                        <tr>
                            {columns.map((column) => (
                                <th
                                    key={column.key}
                                    className={getCellAlignment(column.align)}
                                    style={{ width: column.width }}
                                >
                                    {column.label}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((row, rowIndex) => (
                            <tr
                                key={rowIndex}
                                onClick={() => onRowClick && onRowClick(row)}
                                style={{ cursor: onRowClick ? 'pointer' : 'default' }}
                            >
                                {columns.map((column) => (
                                    <td key={column.key} className={getCellAlignment(column.align)}>
                                        {column.render
                                            ? column.render(row[column.key], row, rowIndex)
                                            : row[column.key]}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

interface TableToolbarProps {
    title?: string
    searchValue?: string
    searchPlaceholder?: string
    onSearchChange?: (value: string) => void
    actions?: ReactNode
}

export const TableToolbar: React.FC<TableToolbarProps> = ({
    title,
    searchValue = '',
    searchPlaceholder = 'Buscar...',
    onSearchChange,
    actions
}) => {
    return (
        <div className="table-toolbar">
            <div className="table-toolbar__left">
                {title && <h3 className="table-toolbar__title">{title}</h3>}
            </div>
            <div className="table-toolbar__right">
                {onSearchChange && (
                    <div className="table-toolbar__search">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={2}
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                            />
                        </svg>
                        <input
                            type="text"
                            value={searchValue}
                            onChange={(e) => onSearchChange(e.target.value)}
                            placeholder={searchPlaceholder}
                        />
                    </div>
                )}
                {actions}
            </div>
        </div>
    )
}

interface TableFooterProps {
    currentPage: number
    totalPages: number
    totalItems: number
    itemsPerPage: number
    onPageChange: (page: number) => void
    onChangeRow?: (rows: number) => void
}

export const TableFooter: React.FC<TableFooterProps> = ({
    currentPage,
    totalPages,
    totalItems,
    itemsPerPage,
    onPageChange,
    onChangeRow
}) => {
    const startItem = (currentPage - 1) * itemsPerPage + 1
    const endItem = Math.min(currentPage * itemsPerPage, totalItems)

    const getPageNumbers = () => {
        const pages: (number | string)[] = []
        const maxVisible = 5

        if (totalPages <= maxVisible) {
            for (let i = 1; i <= totalPages; i++) {
                pages.push(i)
            }
        } else {
            pages.push(1)

            if (currentPage > 3) pages.push('...')

            for (
                let i = Math.max(2, currentPage - 1);
                i <= Math.min(totalPages - 1, currentPage + 1);
                i++
            ) {
                pages.push(i)
            }

            if (currentPage < totalPages - 2) pages.push('...')

            pages.push(totalPages)
        }

        return pages
    }

    return (
        <div className="table-footer">
            <div className="table-footer__left" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                {onChangeRow && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ fontSize: '13px', color: '#6b7280', fontWeight: 500 }}>Filas por página:</span>
                        <select
                            value={itemsPerPage}
                            onChange={(e) => onChangeRow(Number(e.target.value))}
                            style={{
                                padding: '4px 24px 4px 8px',
                                borderRadius: '6px',
                                border: '1px solid #e5e7eb',
                                fontSize: '13px',
                                color: '#374151',
                                background: 'white',
                                cursor: 'pointer'
                            }}
                        >
                            {[5, 10, 20, 30, 40, 50, 100].map(val => (
                                <option key={val} value={val}>{val}</option>
                            ))}
                        </select>
                    </div>
                )}
                <span className="table-footer__info">
                    Mostrando {startItem}-{endItem} de {totalItems}
                </span>
            </div>

            <div className="table-footer__pagination">
                <button
                    className="table-footer__page-btn"
                    onClick={() => onPageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={2}
                        stroke="currentColor"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                    </svg>
                </button>

                {getPageNumbers().map((page, index) =>
                    page === '...' ? (
                        <span key={`ellipsis-${index}`} className="table-footer__page-btn" style={{ cursor: 'default', border: 'none' }}>
                            ...
                        </span>
                    ) : (
                        <button
                            key={page}
                            className={`table-footer__page-btn ${page === currentPage ? 'table-footer__page-btn--active' : ''}`}
                            onClick={() => onPageChange(page as number)}
                        >
                            {page}
                        </button>
                    )
                )}

                <button
                    className="table-footer__page-btn"
                    onClick={() => onPageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={2}
                        stroke="currentColor"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                    </svg>
                </button>
            </div>
        </div>
    )
}

interface StatusBadgeProps {
    status: 'success' | 'warning' | 'danger' | 'info' | 'neutral'
    children: ReactNode
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, children }) => {
    return <span className={`table-cell__badge table-cell__badge--${status}`}>{children}</span>
}

interface ActionButtonProps {
    variant?: 'primary' | 'danger' | 'default'
    onClick?: () => void
    icon: ReactNode
    title?: string
    disabled?: boolean
}

export const ActionButton: React.FC<ActionButtonProps> = ({
    variant = 'default',
    onClick,
    icon,
    title,
    disabled = false
}) => {
    const className = variant === 'default'
        ? 'table-cell__action-btn'
        : `table-cell__action-btn table-cell__action-btn--${variant}`

    return (
        <button
            className={className}
            onClick={disabled ? undefined : onClick}
            title={title}
            type="button"
            disabled={disabled}
            style={{
                opacity: disabled ? 0.5 : 1,
                cursor: disabled ? 'not-allowed' : 'pointer',
                pointerEvents: disabled ? 'none' : 'auto'
            }}
        >
            {icon}
        </button>
    )
}
