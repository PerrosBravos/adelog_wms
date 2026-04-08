import { WarehouseTypeEnum } from '@/graphql/graphql-types'

export type WarehouseFormInput = {
    name: string
    warehouseType: WarehouseTypeEnum
    status?: boolean
}
