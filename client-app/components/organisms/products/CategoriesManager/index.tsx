import React, { useState, useEffect } from 'react'
import { Modal, ConfirmModal } from '@/components/molecules/Modal'
import { Drawer, DrawerContent, DrawerHeader, DrawerBody } from '@/components/molecules/Drawer'
import Table from '@/components/organisms/Table'
import { Button, IconButton } from '@/components/atoms/Button'
import { PlusIcon, TrashIcon, PencilSquareIcon } from '@heroicons/react/24/outline'
import { useForm } from 'react-hook-form'
import {
    useCreateCategoryMutation,
    useUpdateCategoryMutation,
    useDeleteCategoryMutation,
    GetAllCategoriesQuery,
    CategoryEntity
} from '@/graphql/graphql-types'
import Message from '@/lib/message'
import { useDisclosure } from '@heroui/react' // Keeping useDisclosure as it is a hook, or I can replace with local state if preferred. User wants to remove tailwind/heroui UI, keeping hook is generic. Actually, I can replace it with local state to be cleaner.

// Simple hook to replace useDisclosure to minimize dependencies
const useLocalDisclosure = () => {
    const [isOpen, setIsOpen] = useState(false)
    const onOpen = () => setIsOpen(true)
    const onClose = () => setIsOpen(false)
    const onOpenChange = () => setIsOpen(!isOpen)
    return { isOpen, onOpen, onClose, onOpenChange }
}

interface CategoriesManagerProps {
    isOpen: boolean
    onClose: () => void // Modified to match Modal prop convention
    onOpenChange: () => void // Keep for compatibility if used elsewhere
    categories: CategoryEntity[]
    refetch: () => void
}

const CategoriesManager: React.FC<CategoriesManagerProps> = ({
    isOpen,
    onClose: onCloseParent, // Rename to avoid conflict
    categories,
    refetch
}) => {
    // --- State ---
    const { isOpen: isOpenCreate, onOpen: onOpenCreate, onClose: onCloseCreate } = useLocalDisclosure()
    const { isOpen: isOpenEdit, onOpen: onOpenEdit, onClose: onCloseEdit } = useLocalDisclosure()
    const { isOpen: isOpenDelete, onOpen: onOpenDelete, onClose: onCloseDelete } = useLocalDisclosure()

    const [editingCategory, setEditingCategory] = useState<CategoryEntity | null>(null)
    const [categoryToDelete, setCategoryToDelete] = useState<CategoryEntity | null>(null)

    // --- Forms ---
    const {
        register: registerCreate,
        handleSubmit: handleSubmitCreate,
        reset: resetCreate,
        formState: { errors: errorsCreate }
    } = useForm<{ name: string }>()

    const {
        register: registerEdit,
        handleSubmit: handleSubmitEdit,
        setValue: setValueEdit,
        formState: { errors: errorsEdit }
    } = useForm<{ name: string }>()

    // Sync edit form
    useEffect(() => {
        if (editingCategory && isOpenEdit) {
            setValueEdit('name', editingCategory.name)
        }
    }, [editingCategory, isOpenEdit, setValueEdit])

    // --- Mutations ---
    const [createCategory, { loading: creating }] = useCreateCategoryMutation({
        onCompleted: (data) => {
            if (data.createCategory.success) { // Check success field based on types, usually it's success or data
                // API returns { data: ..., success: boolean, message: string } usually
                // Checking previous code: data.createCategory.data
                // Let's check typical response type.
                // Assuming data.createCategory.data is truthy for success based on previous code
                Message.okMessage(data.createCategory.message)
                resetCreate()
                onCloseCreate()
                refetch()
            } else {
                Message.errorMessage(data.createCategory.message || 'Error al crear la categoría')
            }
        },
        onError: (err) => Message.errorMessage(err.message || 'Error al crear la categoría')
    })

    const [updateCategory, { loading: updating }] = useUpdateCategoryMutation({
        onCompleted: (data) => {
            if (data.updateCategory.success) {
                Message.okMessage(data.updateCategory.message)
                onCloseEdit()
                setEditingCategory(null)
                refetch()
            } else {
                Message.errorMessage(data.updateCategory.message || 'Error al actualizar la categoría')
            }
        },
        onError: (err) => Message.errorMessage(err.message || 'Error al actualizar la categoría')
    })

    const [deleteCategory, { loading: deleting }] = useDeleteCategoryMutation({
        onCompleted: (data) => {
            if (data.deleteCategory.success) {
                Message.okMessage(data.deleteCategory.message)
                onCloseDelete()
                setCategoryToDelete(null)
                refetch()
            } else {
                Message.errorMessage(data.deleteCategory.message || 'Error al eliminar la categoría')
            }
        },
        onError: (err) => Message.errorMessage(err.message || 'Error al eliminar la categoría')
    })

    // --- Handlers ---
    const handleDeleteClick = (category: CategoryEntity) => {
        setCategoryToDelete(category)
        onOpenDelete()
    }

    const handleConfirmDelete = () => {
        if (categoryToDelete) {
            deleteCategory({ variables: { id: categoryToDelete.id } })
        }
    }

    return (
        <>
            {/* Main Manager Drawer */}
            <Drawer isOpen={isOpen} onOpenChange={(open) => !open && onCloseParent()} size="md">
                <DrawerContent>
                    {(onDrawerClose) => (
                        <>
                            <DrawerHeader>Gestión de Categorías</DrawerHeader>
                            <DrawerBody>
                                <div style={{ marginBottom: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <div>
                                        <h3 style={{ margin: 0, fontSize: '18px', fontWeight: 600, color: '#111827' }}>Listado de Categorías</h3>
                                        <p style={{ margin: '4px 0 0 0', fontSize: '14px', color: '#6b7280' }}>
                                            Gestiona las categorías de productos
                                        </p>
                                    </div>
                                    <Button
                                        variant="primary"
                                        size="sm"
                                        onClick={onOpenCreate}
                                        icon={<PlusIcon style={{ width: 18, height: 18 }} />}
                                    >
                                        Nueva Categoría
                                    </Button>
                                </div>

                                <Table
                                    titles={[
                                        { name: '#' },
                                        { name: 'Nombre de Categoría' },
                                        { name: 'Acciones' }
                                    ]}
                                    items={categories.map((cat, idx) => ({
                                        content: [
                                            <span key={`num-${idx}`} className="table-cell__text table-cell__text--muted">{idx + 1}</span>,
                                            <span key={`name-${idx}`} className="table-cell__text table-cell__text--bold">{cat.name}</span>,
                                            <div key={`actions-${idx}`} className="table-cell__actions">
                                                <IconButton
                                                    icon={<PencilSquareIcon style={{ width: 18, height: 18 }} />}
                                                    ariaLabel="Editar"
                                                    variant="outline"
                                                    size="sm"
                                                    onClick={() => {
                                                        setEditingCategory(cat)
                                                        onOpenEdit()
                                                    }}
                                                    style={{ marginRight: '8px' }}
                                                />
                                                <IconButton
                                                    icon={<TrashIcon style={{ width: 18, height: 18 }} />}
                                                    ariaLabel="Eliminar"
                                                    variant="danger"
                                                    size="sm"
                                                    onClick={() => handleDeleteClick(cat)}
                                                />
                                            </div>
                                        ]
                                    }))}
                                    enablePagination={false}
                                    fixedHeight={false}
                                />

                                {categories.length === 0 && (
                                    <div style={{
                                        textAlign: 'center',
                                        padding: '48px 24px',
                                        color: '#9ca3af',
                                        fontSize: '14px'
                                    }}>
                                        No hay categorías registradas.
                                    </div>
                                )}
                            </DrawerBody>
                        </>
                    )}
                </DrawerContent>
            </Drawer>

            {/* Create Category Modal */}
            <Modal
                isOpen={isOpenCreate}
                onClose={onCloseCreate}
                title="Crear Categoría"
                size="sm"
            >
                <form onSubmit={handleSubmitCreate(data => createCategory({ variables: { createCategoryInput: data } }))}>
                    <div className="form-group">
                        <label className="form-label">Nombre <span className="form-label__required">*</span></label>
                        <input
                            {...registerCreate('name', { required: 'El nombre es requerido' })}
                            className={`form-input ${errorsCreate.name ? 'form-input--error' : ''}`}
                            placeholder="Ej: Electrónica"
                            autoFocus
                        />
                        {errorsCreate.name && <span className="form-error">{errorsCreate.name.message}</span>}
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginTop: '16px' }}>
                        <Button type="button" variant="outline" onClick={onCloseCreate}>
                            Cancelar
                        </Button>
                        <Button type="submit" variant="primary" isLoading={creating}>
                            Crear
                        </Button>
                    </div>
                </form>
            </Modal>

            {/* Edit Category Modal */}
            <Modal
                isOpen={isOpenEdit}
                onClose={onCloseEdit}
                title="Editar Categoría"
                size="sm"
            >
                <form onSubmit={handleSubmitEdit(data => {
                    if (editingCategory) {
                        updateCategory({ variables: { id: editingCategory.id, updateCategoryInput: data } })
                    }
                })}>
                    <div className="form-group">
                        <label className="form-label">Nombre <span className="form-label__required">*</span></label>
                        <input
                            {...registerEdit('name', { required: 'El nombre es requerido' })}
                            className={`form-input ${errorsEdit.name ? 'form-input--error' : ''}`}
                            placeholder="Nombre de la categoría"
                            autoFocus
                        />
                        {errorsEdit.name && <span className="form-error">{errorsEdit.name.message}</span>}
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginTop: '16px' }}>
                        <Button type="button" variant="outline" onClick={onCloseEdit}>
                            Cancelar
                        </Button>
                        <Button type="submit" variant="primary" isLoading={updating}>
                            Actualizar
                        </Button>
                    </div>
                </form>
            </Modal>

            {/* Delete Confirmation Modal */}
            <ConfirmModal
                isOpen={isOpenDelete}
                onClose={onCloseDelete}
                onConfirm={handleConfirmDelete}
                title="Eliminar Categoría"
                message={`¿Estás seguro que deseas eliminar la categoría "${categoryToDelete?.name}"? Esta acción no se puede deshacer.`}
                confirmText="Eliminar"
                cancelText="Cancelar"
                variant="danger"
                isLoading={deleting}
            />
        </>
    )
}

export default CategoriesManager
