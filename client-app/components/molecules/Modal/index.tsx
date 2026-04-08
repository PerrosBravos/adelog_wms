import React, { ReactNode, useEffect } from 'react'
import { Button } from '@/components/atoms/Button'
import { XMarkIcon, ExclamationTriangleIcon } from '@heroicons/react/24/outline'

interface ModalProps {
    isOpen: boolean
    onClose: () => void
    title: string
    children: ReactNode
    size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl'
    showCloseButton?: boolean
}

export const Modal: React.FC<ModalProps> = ({
    isOpen,
    onClose,
    title,
    children,
    size = 'md',
    showCloseButton = true
}) => {
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden'
        } else {
            document.body.style.overflow = 'unset'
        }
        return () => {
            document.body.style.overflow = 'unset'
        }
    }, [isOpen])

    useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === 'Escape' && isOpen) {
                onClose()
            }
        }
        document.addEventListener('keydown', handleEscape)
        return () => document.removeEventListener('keydown', handleEscape)
    }, [isOpen, onClose])

    if (!isOpen) return null

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div
                className={`modal modal--${size}`}
                onClick={(e) => e.stopPropagation()}
            >
                <div className="modal__header">
                    <h3 className="modal__title">{title}</h3>
                    {showCloseButton && (
                        <button
                            type="button"
                            className="modal__close"
                            onClick={onClose}
                            aria-label="Cerrar"
                        >
                            <XMarkIcon />
                        </button>
                    )}
                </div>
                <div className="modal__content">{children}</div>
            </div>
        </div>
    )
}

interface ConfirmModalProps {
    isOpen: boolean
    onClose: () => void
    onConfirm: () => void
    title: string
    message: string
    confirmText?: string
    cancelText?: string
    variant?: 'danger' | 'warning' | 'info' | 'primary'
    isLoading?: boolean
}

export const ConfirmModal: React.FC<ConfirmModalProps> = ({
    isOpen,
    onClose,
    onConfirm,
    title,
    message,
    confirmText = 'Confirmar',
    cancelText = 'Cancelar',
    variant = 'danger',
    isLoading = false
}) => {
    const getIcon = () => {
        switch (variant) {
            case 'danger':
            case 'warning':
                return <ExclamationTriangleIcon />
            default:
                return null
        }
    }

    const getIconClass = () => {
        switch (variant) {
            case 'danger':
                return 'modal__icon--danger'
            case 'warning':
                return 'modal__icon--warning'
            case 'info':
                return 'modal__icon--info'
            default:
                return ''
        }
    }

    return (
        <Modal isOpen={isOpen} onClose={onClose} title={title} size="sm" showCloseButton={false}>
            <div className="modal__confirm">
                {getIcon() && (
                    <div className={`modal__icon ${getIconClass()}`}>
                        {getIcon()}
                    </div>
                )}
                <p className="modal__message">{message}</p>
                <div className="modal__actions">
                    <Button
                        type="button"
                        variant="outline"
                        size="md"
                        onClick={onClose}
                        disabled={isLoading}
                    >
                        {cancelText}
                    </Button>
                    <Button
                        type="button"
                        variant={variant === 'danger' ? 'danger' : 'primary'}
                        size="md"
                        onClick={onConfirm}
                        isLoading={isLoading}
                    >
                        {confirmText}
                    </Button>
                </div>
            </div>
        </Modal>
    )
}
