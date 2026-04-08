import { WAREHOUSES_ROUTE } from '@/utils/routes'
import { GetWarehousesQuery, WarehouseTypeEnum } from '@/graphql/graphql-types'
import { Button, Switch, Tooltip } from '@heroui/react'
import Link from 'next/link'
import React from 'react'

// Define the row data type based on the query result
export type WarehouseRow = NonNullable<NonNullable<GetWarehousesQuery['getWarehouses']>['data']>[0]

type UseWarehouseTableColumnsProps = {
    onEdit: (warehouse: WarehouseRow) => void
    onToggleStatus: (id: string, currentStatus: boolean) => void
}

export const useWarehouseTableColumns = ({ onEdit, onToggleStatus }: UseWarehouseTableColumnsProps) => {

    const getWarehouseTypeLabel = (type: WarehouseTypeEnum) => {
        switch (type) {
            case WarehouseTypeEnum.SALES:
                return 'Ventas'
            case WarehouseTypeEnum.RENT:
                return 'Renta'
            case WarehouseTypeEnum.MAINTENANCE:
                return 'Mantenimiento'
            default:
                return 'Desconocido'
        }
    }

    const getWarehouseTypeColor = (type: WarehouseTypeEnum) => {
        switch (type) {
            case WarehouseTypeEnum.SALES:
                return 'table-cell__badge--success'
            case WarehouseTypeEnum.RENT:
                return 'table-cell__badge--info'
            case WarehouseTypeEnum.MAINTENANCE:
                return 'table-cell__badge--warning'
            default:
                return 'table-cell__badge--neutral'
        }
    }

    return [
        {
            key: 'name',
            title: 'Nombre',
            render: (warehouse: WarehouseRow) => (
                <div className="flex flex-col">
                    <span className="table-cell__text table-cell__text--bold">{warehouse.name}</span>
                    <span className="table-cell__text table-cell__text--muted text-[10px]">{warehouse.code || '-'}</span>
                </div>
            )
        },
        {
            key: 'type',
            title: 'Tipo',
            render: (warehouse: WarehouseRow) => (
                <span className={`table-cell__badge ${getWarehouseTypeColor(warehouse.warehouseType || WarehouseTypeEnum.SALES)}`}>
                    {getWarehouseTypeLabel(warehouse.warehouseType || WarehouseTypeEnum.SALES)}
                </span>
            )
        },
        {
            key: 'updatedAt',
            title: 'Actualizado',
            render: (warehouse: WarehouseRow) => (
                <span className="table-cell__text table-cell__text--muted">
                    {new Date(warehouse.updatedAt).toLocaleDateString()}
                </span>
            ),
            sortable: true
        },
        {
            key: 'status',
            title: 'Estado',
            render: (warehouse: WarehouseRow) => (
                <Switch
                    size="sm"
                    color="success"
                    isSelected={warehouse.status ?? true} // Default to true if undefined
                    onValueChange={() => onToggleStatus(warehouse.id, warehouse.status ?? true)}
                    aria-label={`Cambiar estado de ${warehouse.name}`}
                >
                </Switch>
            )
        },
        {
            key: 'actions',
            title: 'Acciones',
            render: (warehouse: WarehouseRow) => (
                <div className="table-cell__actions">
                    <Tooltip content="Editar">
                        <button
                            className="table-cell__action-btn"
                            onClick={() => onEdit(warehouse)}
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
                            </svg>
                        </button>
                    </Tooltip>

                    <Tooltip content="Ver Stocks">
                        <Link href={`${WAREHOUSES_ROUTE.url}/${warehouse.id}/stocks`}>
                            <button className="table-cell__action-btn table-cell__action-btn--primary">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
                                </svg>
                            </button>
                        </Link>
                    </Tooltip>
                </div>
            )
        }
    ]
}
