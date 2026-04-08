import { ProductTypeEnum } from '@/graphql/graphql-types'

export type ProductFormInput = {
    description?: string
    code: string
    productTitle: string
    productType: ProductTypeEnum
    barcodeMandatory: boolean
    height?: number
    length?: number
    width?: number
    weight?: number
    defaultBatchHeight?: number
    defaultBatchLength?: number
    defaultBatchWidth?: number
    defaultBatchWeight?: number
    externalVariantId?: string
    category?: string
    status?: boolean
}
