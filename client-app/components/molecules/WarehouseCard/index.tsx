import { GetWarehousesQuery, WarehouseTypeEnum } from '@/graphql/graphql-types'
import { WAREHOUSES_ROUTE } from '@/utils/routes'
import Link from 'next/link'
import React from 'react'
import { Button, Switch, Tooltip } from '@heroui/react'
import { BuildingOfficeIcon, HomeModernIcon, WrenchScrewdriverIcon, CubeIcon } from '@heroicons/react/24/outline'

type TWarehouseCard = {
  warehouse: NonNullable<NonNullable<GetWarehousesQuery['getWarehouses']>['data']>[0]
  onEdit?: () => void
  onToggleStatus?: (status: boolean) => void
}

const WarehouseCard: React.FC<TWarehouseCard> = ({ warehouse, onEdit, onToggleStatus }) => {
  const handleEditClick = (e: any) => { // Using any to bypass PressEvent vs MouseEvent strictness for now
    e?.preventDefault?.()
    e?.stopPropagation?.()
    onEdit?.()
  }

  const getWarehouseTypeLabel = (type: WarehouseTypeEnum | null | undefined) => {
    switch (type) {
      case WarehouseTypeEnum.SALES: return 'Ventas'
      case WarehouseTypeEnum.RENT: return 'Renta'
      case WarehouseTypeEnum.MAINTENANCE: return 'Mantenimiento'
      default: return 'Desconocido'
    }
  }

  const getBadgeClass = (type: WarehouseTypeEnum | null | undefined) => {
    switch (type) {
      case WarehouseTypeEnum.SALES: return 'entity-card__badge--success'
      case WarehouseTypeEnum.RENT: return 'entity-card__badge--info'
      case WarehouseTypeEnum.MAINTENANCE: return 'entity-card__badge--warning'
      default: return 'entity-card__badge--neutral'
    }
  }

  const getIcon = (type: WarehouseTypeEnum | null | undefined) => {
    switch (type) {
      case WarehouseTypeEnum.SALES: return <BuildingOfficeIcon />
      case WarehouseTypeEnum.RENT: return <HomeModernIcon />
      case WarehouseTypeEnum.MAINTENANCE: return <WrenchScrewdriverIcon />
      default: return <BuildingOfficeIcon />
    }
  }

  return (
    <div className='entity-card'>
      {/* Status Toggle - Absolute */}
      <div className='entity-card__status-toggle'>
        {onToggleStatus && (
          <Switch
            size="sm"
            color="success"
            isSelected={warehouse.status ?? true}
            onValueChange={onToggleStatus}
            aria-label="Estado"
          />
        )}
      </div>

      <div className='entity-card__content'>
        {/* Left Side: Icon */}
        <div className='entity-card__icon-wrap'>
          <div className='entity-card__icon-container'>
            {getIcon(warehouse.warehouseType)}
          </div>
        </div>

        {/* Right Side: Details */}
        <div className='entity-card__details'>
          <h3 className='entity-card__title'>{warehouse.name}</h3>

          <div className='entity-card__meta-row'>
            <span className='entity-card__meta-label'>cod:</span>
            <span className='entity-card__meta-value'>{warehouse.code}</span>
          </div>

          <div className='entity-card__meta-row'>
            <span className='entity-card__meta-label'>Productos:</span>
            <span className='entity-card__meta-value' style={{ display: 'flex', alignItems: 'center', gap: '4px', fontWeight: 600, color: '#1e40af' }}>
              <CubeIcon style={{ width: 14, height: 14 }} />
              {warehouse.productCount || 0}
            </span>
          </div>

          <div className='entity-card__meta-row'>
            <span className='entity-card__meta-label'>Actualizado:</span>
            <span className='entity-card__meta-value'>
              {new Date(warehouse.updatedAt).toLocaleDateString()}
            </span>
          </div>

          <div className='entity-card__badge-row'>
            <span className={`entity-card__badge ${getBadgeClass(warehouse.warehouseType)}`}>
              {getWarehouseTypeLabel(warehouse.warehouseType)}
            </span>
          </div>
        </div>
      </div>

      <div className='entity-card__footer'>
        <div className='entity-card__actions'>
          {onEdit && (
            <Button
              className="btn btn--primary btn--sm entity-card__action-btn"
              onPress={handleEditClick}
            >
              Editar
            </Button>
          )}
          <Link href={`${WAREHOUSES_ROUTE.url}/${warehouse.id}/stocks`} className="entity-card__link">
            <Button
              className="btn btn--secondary btn--sm entity-card__action-btn"
            >
              Ver Stocks
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default WarehouseCard
