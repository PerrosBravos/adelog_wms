import React, { useEffect } from 'react'
import {
    Drawer,
    DrawerContent,
    DrawerHeader,
    DrawerBody
} from '@/components/molecules/Drawer'
import { Button } from '@heroui/react'
import { XMarkIcon } from '@heroicons/react/24/outline'
import EditUserForm from '@/components/organisms/forms/users/EditUserForm'
import { StatusEnum, UpdateUserInput, useGetUserByIdQuery, useUpdateUserMutation } from '@/graphql/graphql-types'
import Message from '@/lib/message'

interface UserEditDrawerProps {
    isOpen: boolean
    onClose: () => void
    userId: string | null
    onSuccess: () => void
}

const UserEditDrawer: React.FC<UserEditDrawerProps> = ({
    isOpen,
    onClose,
    userId,
    onSuccess
}) => {
    const { data: userResponse, loading: loadingUser, refetch } = useGetUserByIdQuery({
        fetchPolicy: 'network-only',
        variables: {
            id: (userId || '').toString()
        },
        skip: !userId || !isOpen,
        onError(error) {
            console.log('Error fetching user:', error)
            Message.errorMessage('Error al cargar datos del usuario')
        }
    })

    useEffect(() => {
        if (isOpen && userId) {
            refetch()
        }
    }, [isOpen, userId, refetch])

    const [updateUser, { loading: isSubmitingUpdateUser }] = useUpdateUserMutation({
        onError(error) {
            console.log('Error updating user:', error)
            Message.errorMessage('Error al actualizar usuario')
        }
    })

    const onHandleSubmitUser = (updateUserInput: UpdateUserInput) => {
        updateUser({
            variables: {
                updateUserInput
            },
            onCompleted(data) {
                if (data.updateUser.status !== StatusEnum.OK) {
                    return Message.errorMessage(data.updateUser.message)
                }
                Message.okMessage(data.updateUser.message)
                onSuccess()
                onClose()
            }
        })
    }

    const handleOpenChange = (open: boolean) => {
        if (!open) {
            onClose()
        }
    }

    const userInformation = userResponse?.getUserById.data

    return (
        <Drawer isOpen={isOpen} onOpenChange={handleOpenChange} size="lg">
            <DrawerContent>
                <DrawerHeader className="flex justify-between items-center pb-2 border-b border-gray-200">
                    <h3 className="text-xl font-semibold">Editar Usuario</h3>
                    <Button
                        isIconOnly
                        variant="light"
                        onPress={onClose}
                        size="sm"
                        radius="full"
                    >
                        <XMarkIcon className="w-5 h-5 text-gray-500" />
                    </Button>
                </DrawerHeader>
                <DrawerBody>
                    {loadingUser ? (
                        <div className="flex justify-center items-center h-full p-8">
                            <p>Cargando datos del usuario...</p>
                        </div>
                    ) : (
                        <EditUserForm
                            onSubmit={onHandleSubmitUser}
                            isSubmiting={isSubmitingUpdateUser}
                            userId={(userId || '').toString()}
                            userEmail={userInformation?.email}
                            defaultValues={userInformation ? {
                                name: userInformation.name,
                                lastName: userInformation.lastName,
                                phone: userInformation.phone,
                                roleId: userInformation.roleId,
                                status: userInformation.status,
                                isRoot: userInformation.isRoot
                            } : undefined}
                            onDeleteSuccess={() => {
                                onSuccess()
                                onClose()
                            }}
                        />
                    )}
                </DrawerBody>
            </DrawerContent>
        </Drawer>
    )
}

export default UserEditDrawer
