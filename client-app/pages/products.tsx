import AdministrationLayout from '@/components/layouts'
import { GetServerSideProps, NextPage } from 'next'
import React, { useState } from 'react'
import { IPageBaseProps } from '../interfaces'
import { authUserHeader } from '@/graphql/authSSR'
import {
  SortOrderEnum, useGetProductsQuery, useCreateProductMutation, useUpdateProductMutation,
  useGetAllCategoriesQuery, GetProductsQuery
} from '@/graphql/graphql-types'
import Table from '@/components/organisms/Table'
import { useDebounce } from '@/lib/hooks/useDebounce'
import { Drawer, DrawerBody, DrawerContent, DrawerHeader } from '@/components/molecules/Drawer'
import { useDisclosure } from '@heroui/react'
import { Button } from '@/components/atoms/Button'
import Message from '@/lib/message'
import { PlusIcon, FolderIcon, DocumentArrowUpIcon } from '@heroicons/react/24/outline'

// Components
import NewProductForm from '@/components/organisms/forms/products/NewProductForm'
import EditProductForm from '@/components/organisms/forms/products/EditProductForm'
import CategoriesManager from '@/components/organisms/products/CategoriesManager'
import ProductUploadModal from '@/components/organisms/products/ProductUploadModal'
import { useProductTableColumns } from '@/components/organisms/products/Table/columns'
import { ProductFormInput } from '@/components/organisms/forms/products/types'
import { ProductDetailModal } from '@/components/organisms/products/ProductDetailModal'

type Product = NonNullable<NonNullable<GetProductsQuery['getProducts']>['data']>[0]

const ProductPage: NextPage<IPageBaseProps> = ({ user }) => {
  // --- Modals State ---
  const { isOpen: isOpenCreate, onOpen: onOpenCreate, onOpenChange: onOpenChangeCreate } = useDisclosure()
  const { isOpen: isOpenEdit, onOpen: onOpenEdit, onOpenChange: onOpenChangeEdit } = useDisclosure()
  const { isOpen: isOpenCategories, onOpen: onOpenCategories, onOpenChange: onOpenChangeCategories, onClose: onCloseCategories } = useDisclosure()
  const { isOpen: isOpenUpload, onOpen: onOpenUpload, onOpenChange: onOpenChangeUpload, onClose: onCloseUpload } = useDisclosure()
  const { isOpen: isOpenDetail, onOpen: onOpenDetail, onOpenChange: onOpenChangeDetail } = useDisclosure()

  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)

  // --- Data Fetching ---
  const { data, loading, refetch, variables } = useGetProductsQuery({
    variables: { paginationInput: {} }
  })

  const { data: categoriesData, refetch: refetchCategories } = useGetAllCategoriesQuery()
  const categories = categoriesData?.getAllCategories?.data || []

  // --- Mutations ---
  const [createProduct, { loading: creating }] = useCreateProductMutation({
    onCompleted: (data) => {
      if (data.createProduct.data) {
        Message.okMessage(data.createProduct.message)
        onOpenChangeCreate()
        refetch()
      } else {
        Message.errorMessage(data.createProduct.message || 'Error al crear el producto')
      }
    },
    onError: () => Message.errorMessage('Error al crear el producto')
  })

  const [updateProduct, { loading: updating }] = useUpdateProductMutation({
    onCompleted: (data) => {
      if (data.updateProduct.data) {
        Message.okMessage(data.updateProduct.message)
        onOpenChangeEdit()
        setEditingProduct(null)
        refetch()
      } else {
        Message.errorMessage(data.updateProduct.message || 'Error al actualizar el producto')
      }
    },
    onError: () => Message.errorMessage('Error al actualizar el producto')
  })

  // Mutation for Status Toggle (No modal side-effects)
  const [updateProductStatus] = useUpdateProductMutation({
    onCompleted: (data) => {
      if (data.updateProduct.status) {
        Message.okMessage('Estado actualizado correctamente')
        refetch()
      } else {
        Message.errorMessage(data.updateProduct.message || 'Error al actualizar estado')
      }
    },
    onError: () => Message.errorMessage('Error al actualizar estado')
  })

  // --- Handlers ---
  const handleCreateProduct = (data: ProductFormInput) => {
    createProduct({ variables: { createProductInput: { ...data, code: data.code.toUpperCase(), barcode: null } } })
  }

  const handleUpdateProduct = (data: ProductFormInput) => {
    if (editingProduct) {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { code, productType, barcodeMandatory, ...updateInput } = data
      updateProduct({ variables: { id: editingProduct.id, updateProductInput: updateInput } })
    }
  }

  const handleViewDetails = (product: Product) => {
    setSelectedProduct(product)
    onOpenDetail()
  }

  // --- Table Configuration ---
  const onDebounceFuntion = useDebounce
  const onHandleChangeRows = (rows: number) => refetch({ paginationInput: { ...variables?.paginationInput, rows, page: 1 } })
  const onHandleChangePage = (page: number) => refetch({ paginationInput: { ...variables?.paginationInput, page } })
  const onHandleSort = (sortBy: string, sortOrder: SortOrderEnum) => refetch({ paginationInput: { ...variables?.paginationInput, sortBy, sortOrder } })
  const onHandleSearchProduct = onDebounceFuntion((filter: string) => refetch({ paginationInput: { ...variables?.paginationInput, page: 1, filter } }))

  const handleToggleStatus = (product: Product) => {
    updateProductStatus({
      variables: {
        id: product.id,
        updateProductInput: {
          status: !product.status
        }
      }
    })
  }

  const { titles, items } = useProductTableColumns(
    data?.getProducts?.data || [],
    { currentPage: data?.getProducts?.currentPage || 1, rows: data?.getProducts?.rows || 10 },
    onHandleSort,
    (product) => { setEditingProduct(product); onOpenEdit() },
    handleViewDetails,
    handleToggleStatus
  )

  return (
    <AdministrationLayout user={user}>
      {/* Header Actions */}
      <div className='products-page__header'>
        <div className='products-page__title-group'>
          <h2 className='products-page__title'>Productos</h2>
        </div>

        <div className='products-page__actions'>
          <Button
            onClick={onOpenUpload}
            icon={<DocumentArrowUpIcon style={{ width: '20px', height: '20px' }} />}
            style={{ backgroundColor: '#1e4d9f', borderColor: '#1e4d9f' }}
          >
            Subir Productos CSV
          </Button>
          <Button
            onClick={onOpenCreate}
            icon={<PlusIcon style={{ width: '20px', height: '20px' }} />}
            style={{ backgroundColor: '#1e4d9f', borderColor: '#1e4d9f' }}
          >
            Crear Producto
          </Button>
          <Button
            onClick={onOpenCategories}
            icon={<FolderIcon style={{ width: '20px', height: '20px' }} />}
            style={{ backgroundColor: '#FFC107', borderColor: '#FFC107', color: 'white' }}
          >
            Gestionar Categorías
          </Button>
        </div>
      </div>

      {/* Products Table */}
      <Table
        tableName='Productos'
        isLoading={loading}
        onSearch={onHandleSearchProduct}
        fixedHeight
        titles={titles}
        items={items}
        itemsPerPage={data?.getProducts?.rows || 0}
        currentPage={data?.getProducts?.currentPage || 0}
        totalPages={data?.getProducts?.totalPages || 0}
        totalItems={data?.getProducts?.totalRecords || 0}
        onChangeRow={onHandleChangeRows}
        onChangePage={onHandleChangePage}
      />

      {/* Product Detail Modal */}
      <ProductDetailModal
        isOpen={isOpenDetail}
        onClose={() => onOpenChangeDetail()}
        product={selectedProduct}
        onEdit={(product) => {
          onOpenChangeDetail()
          setEditingProduct(product)
          onOpenEdit()
        }}
      />

      {/* Drawer: Create Product */}
      <Drawer isOpen={isOpenCreate} onOpenChange={onOpenChangeCreate} size="2xl">
        <DrawerContent>
          {(onClose) => (
            <>
              <DrawerHeader style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>Crear Nuevo Producto</DrawerHeader>
              <DrawerBody>
                <div style={{ paddingBottom: '24px' }}>
                  <NewProductForm
                    categories={categories}
                    onSubmit={handleCreateProduct}
                    onCancel={onClose}
                    isLoading={creating}
                  />
                </div>
              </DrawerBody>
            </>
          )}
        </DrawerContent>
      </Drawer>

      {/* Drawer: Edit Product */}
      <Drawer isOpen={isOpenEdit} onOpenChange={onOpenChangeEdit} size="2xl">
        <DrawerContent>
          {(onClose) => (
            <>
              <DrawerHeader style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>Editar Producto: {editingProduct?.code}</DrawerHeader>
              <DrawerBody>
                <div style={{ paddingBottom: '24px' }}>
                  {editingProduct && (
                    <EditProductForm
                      product={editingProduct}
                      categories={categories}
                      onSubmit={handleUpdateProduct}
                      onCancel={onClose}
                      isLoading={updating}
                    />
                  )}
                </div>
              </DrawerBody>
            </>
          )}
        </DrawerContent>
      </Drawer>

      {/* Feature Components */}
      <CategoriesManager
        isOpen={isOpenCategories}
        onOpenChange={onOpenChangeCategories}
        onClose={onCloseCategories}
        categories={categories}
        refetch={refetchCategories}
      />

      <ProductUploadModal
        isOpen={isOpenUpload}
        onClose={onCloseUpload}
        onSuccess={refetch}
      />

    </AdministrationLayout>
  )
}

export default ProductPage

export const getServerSideProps: GetServerSideProps = (ctx) => authUserHeader(ctx)
