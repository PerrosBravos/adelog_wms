import AdministrationLayout from '@/components/layouts'
import { GetServerSideProps, NextPage } from 'next'
import { authUserHeader } from '@/graphql/authSSR'
import { IPageBaseProps } from '../interfaces'
import { useGetStockMovementStatisticsQuery } from '@/graphql/graphql-types'
import {
  ChartBarIcon,
  CheckCircleIcon,
  ClockIcon,
  ExclamationTriangleIcon,
  ArchiveBoxIcon,
  ArrowTrendingUpIcon
} from '@heroicons/react/24/outline'

const Home: NextPage<IPageBaseProps> = ({ user }) => {
  const { data: statisticsResponse, loading: loadingStatistics } = useGetStockMovementStatisticsQuery({
    fetchPolicy: 'network-only'
  })

  const statistics = statisticsResponse?.getStockMovementStatistics.data

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat('es-ES').format(num)
  }

  return (
    <AdministrationLayout user={user} pageTitle="Dashboard">
      <div className="dashboard">
        {/* Header */}
        <div className="dashboard__header">
          <h1 className="dashboard__title">
            <ChartBarIcon />
            Dashboard de Movimientos de Stock
          </h1>
          <p className="dashboard__subtitle">Visión general del sistema de gestión logística</p>
        </div>

        {/* KPI Metrics Cards */}
        <div className="dashboard__metrics">
          <div className="metric-card metric-card--info">
            <div className="metric-card__header">
              <p className="metric-card__label">Total Movimientos</p>
              <div className="metric-card__icon">
                <ChartBarIcon />
              </div>
            </div>
            <p className="metric-card__value">
              {loadingStatistics ? '...' : formatNumber(statistics?.totalMovements || 0)}
            </p>
          </div>

          <div className="metric-card metric-card--success">
            <div className="metric-card__header">
              <p className="metric-card__label">Completados</p>
              <div className="metric-card__icon">
                <CheckCircleIcon />
              </div>
            </div>
            <p className="metric-card__value">
              {loadingStatistics ? '...' : formatNumber(statistics?.completedMovements || 0)}
            </p>
          </div>

          <div className="metric-card metric-card--warning">
            <div className="metric-card__header">
              <p className="metric-card__label">Pendientes</p>
              <div className="metric-card__icon">
                <ClockIcon />
              </div>
            </div>
            <p className="metric-card__value">
              {loadingStatistics ? '...' : formatNumber(statistics?.pendingMovements || 0)}
            </p>
          </div>

          <div className="metric-card metric-card--info">
            <div className="metric-card__header">
              <p className="metric-card__label">En Progreso</p>
              <div className="metric-card__icon">
                <ExclamationTriangleIcon />
              </div>
            </div>
            <p className="metric-card__value">
              {loadingStatistics ? '...' : formatNumber(statistics?.inProgressMovements || 0)}
            </p>
          </div>
        </div>

        {/* Secondary Stats Row */}
        <div className="dashboard__grid">
          <div className="dashboard__col-6">
            <div className="metric-card metric-card--success">
              <div className="metric-card__header">
                <p className="metric-card__label">Items Movidos</p>
                <div className="metric-card__icon">
                  <ArchiveBoxIcon />
                </div>
              </div>
              <p className="metric-card__value">
                {loadingStatistics ? '...' : formatNumber(statistics?.totalItemsMoved || 0)}
              </p>
              <p style={{ fontSize: '13px', color: '#6b7280', marginTop: '8px' }}>
                Total de unidades movidas
              </p>
            </div>
          </div>

          <div className="dashboard__col-6">
            <div className="metric-card metric-card--info">
              <div className="metric-card__header">
                <p className="metric-card__label">Promedio por Movimiento</p>
                <div className="metric-card__icon">
                  <ArrowTrendingUpIcon />
                </div>
              </div>
              <p className="metric-card__value">
                {loadingStatistics
                  ? '...'
                  : (statistics?.averageItemsPerMovement || 0).toFixed(1)}
              </p>
              <p style={{ fontSize: '13px', color: '#6b7280', marginTop: '8px' }}>
                Items promedio por movimiento
              </p>
            </div>
          </div>
        </div>

        {/* Data Lists */}
        <div className="dashboard__grid">
          <div className="dashboard__col-6">
            <div className="list-card">
              <div className="list-card__header">
                <h3 className="list-card__title">Movimientos por Almacén</h3>
              </div>
              <div className="list-card__body">
                {loadingStatistics ? (
                  <div style={{ padding: '40px', textAlign: 'center', color: '#6b7280' }}>
                    <p>Cargando...</p>
                  </div>
                ) : (
                  statistics?.movementsByWarehouse?.map((warehouse: any, index: number) => (
                    <div key={index} className="list-card__item">
                      <div>
                        <p className="list-card__item-title">{warehouse.warehouseName}</p>
                        <p className="list-card__item-subtitle">
                          {warehouse.count} movimientos totales
                        </p>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <p className="list-card__item-value list-card__item-value--success">
                          {warehouse.completed} completados
                        </p>
                        <p className="list-card__item-meta">{warehouse.pending} pendientes</p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          <div className="dashboard__col-6">
            <div className="list-card">
              <div className="list-card__header">
                <h3 className="list-card__title">Tendencia Mensual</h3>
              </div>
              <div className="list-card__body">
                {loadingStatistics ? (
                  <div style={{ padding: '40px', textAlign: 'center', color: '#6b7280' }}>
                    <p>Cargando...</p>
                  </div>
                ) : (
                  statistics?.movementsByMonth?.slice(-6).map((month: any, index: number) => (
                    <div key={index} className="list-card__item">
                      <div>
                        <p className="list-card__item-title">{month.month}</p>
                        <p className="list-card__item-subtitle">{month.count} movimientos</p>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <p className="list-card__item-value list-card__item-value--success">
                          {month.completed} completados
                        </p>
                        <p className="list-card__item-meta">
                          {month.count > 0
                            ? ((month.completed / month.count) * 100).toFixed(1)
                            : 0}
                          % éxito
                        </p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Summary Section */}
        <div className="dashboard__summary">
          <h3 className="dashboard__summary-title">Resumen del Sistema</h3>
          <div className="dashboard__summary-grid">
            <div className="dashboard__summary-item">
              <p className="dashboard__summary-value">{statistics?.totalMovements || 0}</p>
              <p className="dashboard__summary-label">Movimientos Totales</p>
            </div>
            <div className="dashboard__summary-item">
              <p className="dashboard__summary-value">{statistics?.totalItemsMoved || 0}</p>
              <p className="dashboard__summary-label">Items Movidos</p>
            </div>
            <div className="dashboard__summary-item">
              <p className="dashboard__summary-value">
                {statistics?.averageItemsPerMovement
                  ? statistics.averageItemsPerMovement.toFixed(1)
                  : 0}
              </p>
              <p className="dashboard__summary-label">Promedio por Movimiento</p>
            </div>
          </div>
        </div>
      </div>
    </AdministrationLayout>
  )
}

export default Home

export const getServerSideProps: GetServerSideProps = (ctx) => authUserHeader(ctx)
