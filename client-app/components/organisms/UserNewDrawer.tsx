import React from 'react'
import {
    Drawer,
    DrawerContent,
    DrawerHeader,
    DrawerBody
} from '@/components/molecules/Drawer'
import { Button } from '@heroui/react'
import { XMarkIcon } from '@heroicons/react/24/outline'
import NewUserForm from '@/components/organisms/forms/users/NewUserForm'
import { CreateUserInput, StatusEnum, useCreateUserMutation } from '@/graphql/graphql-types'
import Message from '@/lib/message'

interface UserNewDrawerProps {
    isOpen: boolean
    onClose: () => void
    onSuccess: () => void
}

const UserNewDrawer: React.FC<UserNewDrawerProps> = ({
    isOpen,
    onClose,
    onSuccess
}) => {
    const [createUser, { loading: isSubmitingUser }] = useCreateUserMutation({
        onError(error) {
            console.log('Error creating user:', error)
            Message.errorMessage('Error al crear usuario')
        }
    })

    const onHandleSubmit = (createUserInput: CreateUserInput) => {
        createUser({
            variables: {
                createUserInput
            },
            onCompleted(data) {
                if (data.createUser.status !== StatusEnum.OK) {
                    return Message.errorMessage(data.createUser.message)
                }
                Message.okMessage(data.createUser.message)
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

    return (
        <Drawer isOpen={isOpen} onOpenChange={handleOpenChange} size="lg">
            <DrawerContent>
                <DrawerHeader className="flex justify-between items-center pb-2 border-b border-gray-200">
                    <h3 className="text-xl font-semibold">Crear Usuario</h3>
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
                    <NewUserForm
                        onSubmit={onHandleSubmit}
                        isSubmiting={isSubmitingUser}
                    />
                </DrawerBody>
            </DrawerContent>
        </Drawer>
    )
}

export default UserNewDrawer
