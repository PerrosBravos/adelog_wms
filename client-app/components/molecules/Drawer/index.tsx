import React, { ReactNode, useEffect, useState } from 'react'

interface DrawerProps {
    isOpen: boolean
    onOpenChange: (isOpen: boolean) => void
    children: ReactNode
    size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full'
}

// Custom Drawer Implementation matching HeroUI API structure but with our SCSS
export const Drawer: React.FC<DrawerProps> = ({
    isOpen,
    onOpenChange,
    children,
    size = 'md'
}) => {
    const [visible, setVisible] = useState(false)
    const [isClosing, setIsClosing] = useState(false)

    useEffect(() => {
        if (isOpen) {
            setVisible(true)
            setIsClosing(false)
            document.body.style.overflow = 'hidden'
        } else if (visible) {
            setIsClosing(true)
            const timer = setTimeout(() => {
                setVisible(false)
                setIsClosing(false)
                document.body.style.overflow = 'unset'
            }, 300)
            return () => clearTimeout(timer)
        }
    }, [isOpen])

    useEffect(() => {
        return () => { document.body.style.overflow = 'unset' }
    }, [])

    const handleClose = () => {
        if (typeof onOpenChange === 'function') {
            onOpenChange(false)
        } else {
            console.warn('Drawer: onOpenChange is not a function', { onOpenChange })
        }
    }

    if (!visible) return null

    return (
        <div className={`drawer-overlay ${isClosing ? 'is-closing' : ''}`} onClick={handleClose}>
            <div className={`drawer drawer--${size} ${isClosing ? 'is-closing' : ''}`} onClick={(e) => e.stopPropagation()}>
                {React.Children.map(children, child => {
                    if (React.isValidElement(child) && child.type === DrawerContent) {
                        return React.cloneElement(child as React.ReactElement<any>, { onClose: handleClose })
                    }
                    return child
                })}
            </div>
        </div>
    )
}

export const DrawerContent: React.FC<{
    children: ReactNode | ((onClose: () => void) => ReactNode),
    onClose?: () => void
}> = ({ children, onClose }) => {
    return (
        <>
            {typeof children === 'function' && onClose ? children(onClose) : children as ReactNode}
        </>
    )
}

export const DrawerHeader: React.FC<{ children: ReactNode, className?: string, style?: React.CSSProperties }> = ({ children, className, style }) => {
    return (
        <div className={`drawer__header ${className || ''}`} style={style}>
            {typeof children === 'string' ? <h3 className="drawer__title">{children}</h3> : children}
        </div>
    )
}

export const DrawerBody: React.FC<{ children: ReactNode, className?: string, style?: React.CSSProperties }> = ({ children, className, style }) => {
    return (
        <div className={`drawer__body ${className || ''}`} style={style}>
            {children}
        </div>
    )
}

export const DrawerFooter: React.FC<{ children: ReactNode, className?: string, style?: React.CSSProperties }> = ({ children, className, style }) => {
    return (
        <div className={`drawer__footer ${className || ''}`} style={style}>
            {children}
        </div>
    )
}
